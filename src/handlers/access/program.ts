import * as adodb from 'node-adodb';
import { AppDataSource as db } from '../../db/datasource';
import { Program } from '../../db/entities/program';

export async function programSeeder(connection: adodb.open, window: any) {
  try {
    window.webContents.send('import-data', { key: 'program', type: 'start' });

    const _programs = db.getRepository(Program);

    const all = await _programs.find({ select: ['id'] });
    await _programs.softRemove(all);
    const old: any[] = await connection.query('SELECT * FROM tpgm');

    const total = await _programs.count();

    if (total !== 0) return;

    const data = old.map(
      ({ NO, Name_program }) =>
        new Program({ name: Name_program, code: `${NO}` })
    );

    for (let pgm of data) {
      await _programs.save(pgm);
    }

    window.webContents.send('import-data', { key: 'program', type: 'end' });
  } catch (err) {
    window.webContents.send('import-data', { key: 'program', type: 'error' });
  }
}
