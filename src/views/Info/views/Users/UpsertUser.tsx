import { Button, Form } from 'antd';
import ModalWrapper from '../../../../components/wrappers/Modal/ModalWrapper';
import { useEffect, useState } from 'react';
import { useYupResolver } from '../../../../hook';
import yup from '../../../../config/yup';
import styled from 'styled-components';
import * as Global from '../../../../global';
import TeInput from '../../../../components/wrappers/Input/TeInput';
import {
  GetRolesList,
  getSingleUser,
  getUnitList,
  upsertUser,
} from '../../../../service';
import TeSelect from '../../../../components/wrappers/Input/TeSelect';
import { EMPLOYEE_TYPE } from '../../../../model/employee-type';
import { Dict } from '../../../../contants';

const schema = yup.object({
  fullName: yup.string().required(),
  isFanni: yup.boolean().required(),
  empType: yup.number(),
  empNumber: yup.string(),
  unitId: yup.string(),
  roleId: yup.string(),
});

const UpsertUser: React.FC<any> = ({ id, onConfirm, ...props }) => {
  const [info, setInfo] = useState(props);
  const [units, setUnits] = useState([]);
  const [roles, setRoles] = useState([]);
  const [form] = Form.useForm();
  const resolver = useYupResolver(schema, form.getFieldsValue);

  const loadUnits = async () => {
    const { list: _unints } = await getUnitList({});
    const { list: _roles } = await GetRolesList({});
    setUnits(_unints.map((x: any) => ({ label: x?.name, value: x?.id })));
    setRoles(_roles.map((x: any) => ({ label: x?.name, value: x?.id })));
  };

  const handleSubmit = async () => {
    try {
      await form.validateFields();
      let data = await form.getFieldsValue();
      if (id) {
        data = { ...data, id };
      }
      await upsertUser(data);
      onConfirm && onConfirm();
    } catch (err) {}
  };

  const loadUser = async () => {
    const { fullName, empNumber, empType, isFanni, role, unit, isAdmin } =
      await getSingleUser(id);
    form.setFieldsValue({
      fullName,
      empNumber,
      empType,
      isFanni,
      roleId: role?.id,
      unit: unit?.id,
    });
  };

  useEffect(() => {
    setInfo(props);
  }, [props.open]);

  useEffect(() => {
    loadUnits();
  }, []);

  useEffect(() => {
    if (id) {
      loadUser();
    } else {
      form.resetFields();
    }
  }, [id]);

  const search = (input: any, option: any) =>
    option?.label?.toLowerCase().includes(input.toLowerCase());

  return (
    <ModalWrapper {...info} onCancel={onConfirm} width="600px">
      <Form form={form}>
        <Grid>
          <Global.FieldBlock>
            <Global.FieldTitle $required={true}>{'نام'}</Global.FieldTitle>
            <Form.Item name="fullName" rules={[resolver]}>
              <TeInput type="text" />
            </Form.Item>
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle>{'شماره کارمندی'}</Global.FieldTitle>
            <Form.Item name="empNumber" rules={[resolver]}>
              <TeInput type="text" ltr={true} />
            </Form.Item>
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle>{'عنوان شغلی'}</Global.FieldTitle>
            <Form.Item name="roleId" rules={[resolver]}>
              <TeSelect options={roles} showSearch filterOption={search} />
            </Form.Item>
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle>{'رابطه استخدامی'}</Global.FieldTitle>
            <Form.Item name="empType" rules={[resolver]}>
              <TeSelect
                options={EMPLOYEE_TYPE.map(({ NO, Type_Estekdam }: any) => ({
                  label: Type_Estekdam,
                  value: NO,
                }))}
              />
            </Form.Item>
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle>{'واحد'}</Global.FieldTitle>
            <Form.Item name="unitId" rules={[resolver]}>
              <TeSelect options={units} />
            </Form.Item>
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle>{'رابطه فنی'}</Global.FieldTitle>
            <Form.Item name="isFanni" rules={[resolver]}>
              <TeSelect
                options={[
                  {
                    value: true,
                    label: 'عوامل فنی',
                  },
                  {
                    value: false,
                    label: 'عوامل غیرفنی',
                  },
                ]}
              />
            </Form.Item>
          </Global.FieldBlock>
        </Grid>
      </Form>
      <Global.ActionBar>
        <Button type="primary" htmlType="button" onClick={handleSubmit}>
          {Dict.CONFIRM}
        </Button>
      </Global.ActionBar>
    </ModalWrapper>
  );
};
const Grid = styled(Global.Grid)`
  grid-template-columns: 1fr 1fr 1fr;
  padding: 1rem 1rem 0 1rem;
`;
export default UpsertUser;
