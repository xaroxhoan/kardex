import * as adodb from 'node-adodb';
import { AppDataSource as db } from '../../db/datasource';
import { Category } from '../../db/entities/category';

export async function categorySeeder(connection: adodb.open, window: any) {
  try {
    window.webContents.send('import-data', { key: 'catgory', type: 'start' });

    const _categories = db.getRepository(Category);

    const all = await _categories.find({ select: ['id'] });
    await _categories.softRemove(all);
    const old: any[] = await connection.query('SELECT * FROM tdevice');

    const total = await _categories.count();

    if (total !== 0) return;

    const data = old.map(
      ({ NO, NAME_Device }) =>
        new Category({
          code: `${NO}`,
          name: NAME_Device,
        })
    );

    for (let cat of data) {
      await _categories.save(cat);
    }

    window.webContents.send('import-data', { key: 'category', type: 'end' });
  } catch (err) {
    window.webContents.send('import-data', { key: 'category', type: 'error' });
  }
}
