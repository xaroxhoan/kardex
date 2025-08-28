import { Offish } from '../../db/entities/offish';
import { AppDataSource as db } from '../../db/datasource';
import { Equipment } from '../../db/entities/equipment';

const offishRepo = db.getRepository(Offish);
const equipmentRepo = db.getRepository(Equipment);

const handler = async () => {
  const ongoing_offishs = offishRepo.count({
    where: {
      status: 2,
    },
  });

  const total_offishes = offishRepo.count();

  const ongoing_equipment = equipmentRepo.count({
    where: {
      occupied: true,
    },
  });

  const total_equipments = equipmentRepo.count();

  const [ongoingEq, totalEq, ongoingOffish, totalOffish] = await Promise.all([
    ongoing_equipment,
    total_equipments,
    ongoing_offishs,
    total_offishes,
  ]);

  return {
    ongoingEq,
    totalEq,
    ongoingOffish,
    totalOffish,
  };
};
export const TablesCount: [string, any] = ['tables-count', handler];
