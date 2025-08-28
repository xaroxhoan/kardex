import * as adodb from 'node-adodb';
import { AppDataSource as db } from '../../db/datasource';
import { Equipment } from '../../db/entities/equipment';
import { Place } from '../../db/entities/place';
import { Company } from '../../db/entities/company';
import { Category } from '../../db/entities/category';

export async function equipmentSeeder(connection: adodb.open, window: any) {
  try {
    window.webContents.send('import-data', { key: 'equipment', type: 'start' });

    const _eq = db.getRepository(Equipment);

    const all = await _eq.find({ select: ['id'] });
    await _eq.softRemove(all);
    const old: any[] = await connection.query('SELECT * FROM tequipment');

    const _places = db.getRepository(Place);
    const _co = db.getRepository(Company);
    const _cateories = db.getRepository(Category);

    const total = await _eq.count();
    if (total !== 0) return;

    const palces = await _places.find();
    const companies = await _co.find();
    const categories = await _cateories.find();

    const data = old.map(
      (x) =>
        new Equipment({
          code: `${x.NO}`,
          amval: `${x.NO_Amval}`,
          fanni: `${x.NO_Technical}`,
          serial: `${x.NO_serial}`,
          description: x.Description,
          model: `${x.Model}`,
          status: x.Situation,
          place: palces.find((p) => p.code === `${x.NO_Place}`),
          company: companies.find((c) => c.code === `${x.NO_CO}`),
          category: categories.find((c) => c.code === `${x.NO_Device}`),
        })
    );

    for (let eq of data) {
      await _eq.save(eq);
    }

    window.webContents.send('import-data', { key: 'equipment', type: 'end' });
  } catch (err) {
    window.webContents.send('import-data', { key: 'equipment', type: 'error' });
  }
}
