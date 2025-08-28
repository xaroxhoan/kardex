import * as adodb from 'node-adodb';
import { AppDataSource as db } from '../../db/datasource';
import { Role } from '../../db/entities/role';
import { User } from '../../db/entities/user';
import { BrowserWindow } from 'electron';
import { categorySeeder } from './category';
import { companySeeder } from './company';
import { placeSeeder } from './place';
import { programSeeder } from './program';
import fs from 'fs';
import { equipmentSeeder } from './equipment';
import { runAllSeeders } from '../../db/runSeeders';
import { offishSeeder } from './offish';

export const ImportOldDatabase = async (
  path: string,
  mainWindow: BrowserWindow
) => {
  if (!path.includes('mdb')) throw new Error('Database path is not valid');

  const connection = adodb.open(
    `Provider=Microsoft.Jet.OLEDB.4.0;Data Source=${path};`
  );

  try {
    await db.destroy();
    if (fs.existsSync('database.db')) {
      fs.rmSync('database.db', { force: true });
    }
    await db.initialize();
    await runAllSeeders();

    await RoleSeeder(connection, mainWindow);

    await UserSeeder(connection, mainWindow);

    await categorySeeder(connection, mainWindow);

    await companySeeder(connection, mainWindow);

    await placeSeeder(connection, mainWindow);

    await programSeeder(connection, mainWindow);

    await equipmentSeeder(connection, mainWindow);

    await offishSeeder(connection, mainWindow);

    return { status: true, payload: {} };
  } catch (err) {
    return { status: false, message: err.message };
  }
};

async function RoleSeeder(connection: adodb.open, mainWindow: any) {
  const _roles = db.getRepository(Role);
  try {
    mainWindow.webContents.send('import-data', { key: 'role', type: 'start' });

    const all = await _roles.find({ select: ['id'] });
    await _roles.softRemove(all);
    const old: any[] = await connection.query('SELECT * FROM tposition');

    const total = await _roles.count();

    if (total !== 0) return;

    const data = old.map(
      ({ NO, Name_position }: any) =>
        new Role({ name: Name_position, code: `${NO}` })
    );

    for (let role of data) {
      await _roles.save(role);
    }
    mainWindow.webContents.send('import-data', { key: 'role', type: 'end' });
  } catch (err) {
    mainWindow.webContents.send('import-data', { key: 'role', type: 'error' });
  }
}

async function UserSeeder(connection: adodb.open, window: any) {
  const _users = db.getRepository(User);
  try {
    window.webContents.send('import-data', { key: 'user', type: 'start' });

    const fanni: any[] = await connection.query('SELECT * FROM tavamel_fani');
    const non_fani: any[] = await connection.query(
      'SELECT * FROM tavamel_not_fani'
    );

    const count = await _users.count();

    if (count !== 0) return;

    let fani = fanni.map(
      (x) =>
        new User({
          isFanni: true,
          fullName: x.Name,
          empType: x.Type_estekhdam,
          empNumber: `${x.NO_karmandi}`,
        })
    );

    let nonFani = non_fani.map(
      (x) =>
        new User({
          isFanni: false,
          fullName: x.Name,
          empType: x.Type_estekhdam,
          empNumber: `${x.NO_karmandi}`,
        })
    );

    const admin = new User({
      isFanni: true,
      isAdmin: true,
      fullName: 'ادمین',
      password: Buffer.from('ADmin2024').toString('hex'),
    });

    const list = [...fani, ...nonFani, admin];

    for (let user of list) {
      await _users.save(user);
    }
    window.webContents.send('import-data', { key: 'user', type: 'end' });
  } catch (err) {
    window.webContents.send('import-data', { key: 'user', type: 'error' });
  }
}
