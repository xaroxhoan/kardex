import * as adodb from 'node-adodb';
import { AppDataSource as db } from '../../db/datasource';
import { Place } from '../../db/entities/place';

export async function placeSeeder(connection: adodb.open, window: any) {
  try {
    window.webContents.send('import-data', { key: 'place', type: 'start' });

    const _places = db.getRepository(Place);

    const all = await _places.find({ select: ['id'] });
    await _places.softRemove(all);
    const old: any[] = await connection.query('SELECT * FROM tplace');

    const total = await _places.count();

    if (total !== 0) return;

    const data = old.map(
      ({ NO, NAME_Place }) => new Place({ name: NAME_Place, code: `${NO}` })
    );

    for (let place of data) {
      await _places.save(place);
    }

    window.webContents.send('import-data', { key: 'place', type: 'end' });
  } catch (err) {
    window.webContents.send('import-data', { key: 'place', type: 'error' });
  }
}
