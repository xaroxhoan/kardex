import * as adodb from 'node-adodb';
import { AppDataSource as db } from '../../db/datasource';
import { Company } from '../../db/entities/company';

export async function companySeeder(connection: adodb.open, window: any) {
  try {
    window.webContents.send('import-data', { key: 'company', type: 'start' });

    const _componies = db.getRepository(Company);

    const all = await _componies.find({ select: ['id'] });
    await _componies.softRemove(all);
    const old: any[] = await connection.query('SELECT * FROM tco');

    const total = await _componies.count();

    if (total !== 0) return;

    const data = old.map(
      ({ No, NAME_CO }) => new Company({ code: `${No}`, name: NAME_CO })
    );

    for (let co of data) {
      await _componies.save(co);
    }

    window.webContents.send('import-data', { key: 'company', type: 'end' });
  } catch (err) {
    window.webContents.send('import-data', { key: 'company', type: 'error' });
  }
}
