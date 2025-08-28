import { AppDataSource as db } from '../../db/datasource';
import { Offish } from '../../db/entities/offish';
import { Equipment } from '../../db/entities/equipment';
import { OffishEquipment } from '../../db/entities/offish-equipment';
import { In } from 'typeorm';
import { Dict } from '../../contants';
import { User } from '../../db/entities/user';
import { OffishDescription } from '../../db/entities/offish-description';

const _offishes = db.getRepository(Offish);
const _equipments = db.getRepository(Equipment);
const _oe = db.getRepository(OffishEquipment);
const _users = db.getRepository(User);
const _descriptios = db.getRepository(OffishDescription);

const handler = async (data: any) => {
  const { offishId, eqList, description, userId } = data || {};
  const offish = await _offishes.findOneBy({ id: offishId });

  if (!offish) throw new Error(Dict.RECORDE_DOES_NOT_EXIST);

  let equipments = await _equipments.find({
    where: { id: In(eqList?.map((x: any) => x.id) || []) },
  });

  equipments = eqList.map((e: any) => {
    const item = equipments.find((x) => e.id === x.id);

    if (!item) return;

    return item;
  });

  let content = '';

  if (description) {
    content += `<p class="user-content">${description}</>`;
  }

  for (let equipment of equipments) {
    const count = eqList?.find((x: any) => x.id === equipment.id)?.count || 1;
    await _oe.save(new OffishEquipment({ offish, equipment, count }));
  }

  if (equipments.length !== 0) {
    const eq = equipments.map(
      (x, index) => `
      <tr>
        <td>${index + 1}</td>
        <td>${x?.fanni}</td>
        <td>${x?.model}</td>
        <td>${x?.amval}</td>
      <tr>
    `
    );

    content += `
      <div class="equipments">
        <p class="message">لیست تجهیزات زیر اضافه شد</p>

        <table>
          <thead>
            <tr>
              <th>ردیف</th>
              <th>کد فنی</th>
              <th>مدل دستگاه</th>
              <th>شماره اموال</th>
            <tr>
          </thead>

          <tbody>
              ${eq}
          </tbody>
        </table>
      </div>
    `;
  }

  if (content !== '') {
    const descriptor = await _users.findOneBy({ id: userId });

    await _descriptios.save(
      new OffishDescription({ content, offish, descriptor })
    );
  }

  return Dict.SUCCESS_MESSAGE;
};

export const AddEquipments: [string, any] = ['add-equipments', handler];
