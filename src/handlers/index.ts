import { UpsertUnit, GetUnitList, RemoveUnit, GetSingleUnit } from './units';
import {
  upsertUser,
  getUsers,
  GetSingleUser,
  RemoveUser,
  ResetPassword,
  ChangePassword,
} from './user';
import {
  GetProgramList,
  RemoveProgram,
  UpsertProgram,
  GetSingleProgram,
} from './program';
import {
  GetPlacesList,
  GetSinglePlace,
  RemovePlace,
  UpsertPlace,
} from './places';
import {
  GetCompaniesList,
  GetSingleCompany,
  RemoveCompany,
  UpsertCompany,
} from './Company';
import {
  GetCategoriesList,
  GetSingleCategory,
  UpsertCategory,
  RemoveCategory,
} from './categories';
import {
  GetEquipmentList,
  GetSingleEquipment,
  RemoveEquipment,
  UpsertEquipment,
} from './Equipments';
import { GetRolesList, GetSingleRole, RemoveRole, UpsertRole } from './Role';
import {
  AddDescription,
  CancelOffish,
  DeleteOffish,
  EndOffish,
  GetOffishList,
  GetSingleOffish,
  StartOffish,
  UpsertOffish,
  AddEquipments,
  GetOffishListMinimal,
} from './offish';
import {
  GetOffihDeliveryByHours,
  GetOffishReports,
  TablesCount,
} from './reports';
import { GetSingleConfig, UpsertCofig } from './config';

const handlers = new Map([
  upsertUser,
  getUsers,
  UpsertUnit,
  GetSingleUser,
  RemoveUser,
  ChangePassword,
  ResetPassword,
  GetUnitList,
  GetSingleUnit,
  RemoveUnit,
  GetProgramList,
  RemoveProgram,
  UpsertProgram,
  GetSingleProgram,
  GetPlacesList,
  GetSinglePlace,
  UpsertPlace,
  RemovePlace,
  GetCompaniesList,
  GetSingleCompany,
  RemoveCompany,
  UpsertCompany,
  GetCategoriesList,
  GetSingleCategory,
  RemoveCategory,
  UpsertCategory,
  GetEquipmentList,
  GetSingleEquipment,
  RemoveEquipment,
  UpsertEquipment,
  GetRolesList,
  GetSingleRole,
  RemoveRole,
  UpsertRole,
  GetOffishList,
  GetOffishListMinimal,
  GetSingleOffish,
  UpsertOffish,
  StartOffish,
  EndOffish,
  CancelOffish,
  GetOffishReports,
  GetSingleConfig,
  UpsertCofig,
  TablesCount,
  GetOffihDeliveryByHours,
  DeleteOffish,
  AddDescription,
  AddEquipments,
]);
export default handlers;
