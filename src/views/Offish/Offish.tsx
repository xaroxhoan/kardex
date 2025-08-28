import ContentBody from '../../components/ContentBody';
import yup from '../../config/yup';
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import * as Global from '../../global';
import { Button, Form } from 'antd';
import styled from 'styled-components';
import {
  IoClose,
  IoPrintOutline,
  IoReturnUpForwardOutline,
  IoSaveOutline,
} from 'react-icons/io5';
import { useYupResolver } from '../../hook';
import {
  getUserList,
  GetProgramList,
  getUnitList,
  GetRolesList,
  getSingleOffish,
  UpsertOffish,
} from '../../service';
import TeSelect from '../../components/wrappers/Input/TeSelect';
import TeDatePicker from '../../components/wrappers/Input/TeDatePicker';
import EquipmentField from './EquipmentField';
import CrewField from './CrewField';
import { fixDate } from '../../config/datetime';
import { useSelector } from 'react-redux';
import { IStore } from '../../store/store';
import TeTextArea from '../../components/wrappers/Input/TeTextArea';
import ConfirmModal from '../../components/wrappers/Modal/ConfirmModal';

const schema = yup.object({
  id: yup.string().nullable(),
  unit: yup.string().required(),
  producer: yup.string().required(),
  program: yup.string().required(),
  crew: yup
    .array()
    .test(
      'crew',
      'اضافه کردن حداقل یک تحویل گیرنده الزامی است.',
      (value, context) => value.length !== 0
    )
    .default([]),
  fromDate: yup.object().required(),
  toDate: yup.object().required(),
  equipments: yup.array(),
  description: yup.string().nullable(),
});

const Offish: React.FC<any> = () => {
  const { id, clone } = useParams();
  const [form] = Form.useForm();
  const [users, setUsers] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [units, setUnits] = useState([]);
  const [roles, setRoles] = useState([]);
  const resolver = useYupResolver(schema, form.getFieldsValue);
  const navigate = useNavigate();

  const { user: currentUser } = useSelector((s: IStore) => s.auth);

  useEffect(() => {
    if (id !== 'new') {
      initOffish();
    }
  }, [id]);

  const initOffish = async () => {
    const eq = await getSingleOffish(id);
    form.setFieldsValue({
      unit: eq?.unit?.id,
      producer: eq?.producer?.id,
      program: eq?.program?.id,
      fromDate: fixDate(eq?.fromDate),
      toDate: fixDate(eq?.toDate),
      crew: eq?.crew?.map(({ role, user }: any) => ({
        roleId: role?.id,
        userId: user?.id,
      })),
      equipments: eq?.equipments.map((l: any, index: number) => ({
        ...l,
        company: l?.company?.name,
        category: l?.category?.name,
        place: l?.place?.name,
        index,
      })),
    });
  };

  const loadData = async () => {
    const [_users, _pgms, _units, _roles] = await Promise.all([
      getUserList({}),
      GetProgramList({}),
      getUnitList({}),
      GetRolesList({}),
    ]);

    setPrograms(_pgms?.list);
    setUsers(_users?.list);
    setUnits(_units?.list);
  };

  useEffect(() => {
    loadData();
  }, []);

  const search = (input: any, option: any) =>
    option?.label?.toLowerCase().includes(input.toLowerCase());

  const save = async (status: number) => {
    try {
      await form.validateFields();
      let data = await form.getFieldsValue();
      if (id !== 'new') {
        data = {
          ...data,
          status,
          deliverer: currentUser.id,
          fromDate: data.fromDate.toString(),
          toDate: data?.toDate?.toString(),
          equipments: data?.equipments?.map((x: any, index: number) => ({
            ...x,
            index,
          })),
        };

        if (!clone) {
          data = { ...data, id };
        }
        const res = await UpsertOffish(data);
      } else {
        data = {
          ...data,
          deliverer: currentUser.id,
          status,
          fromDate: data.fromDate.toString(),
          toDate: data?.toDate?.toString(),
          equipments: data?.equipments?.map((x: any, index: number) => ({
            ...x,
            index,
          })),
        };
        const res = await UpsertOffish(data);
      }
      navigate('/panel/home');
    } catch (err) {}
  };

  const leave = () => {
    navigate('/panel/home');
  };

  return (
    <ContentBody reverse={true}>
      <ContentBody.Scrollable>
        <Form form={form}>
          <MainInfoContainer>
            <BasicInfoGrid>
              <Global.FieldBlock>
                <Global.FieldTitle>{'واحد'}</Global.FieldTitle>
                <Form.Item name="unit" rules={[resolver]}>
                  <TeSelect
                    showSearch
                    options={units?.map((x: any) => ({
                      label: x?.name,
                      value: x?.id,
                    }))}
                    filterOption={search}
                  />
                </Form.Item>
              </Global.FieldBlock>

              <Global.FieldBlock>
                <Global.FieldTitle>{'تهیه‌کننده'}</Global.FieldTitle>
                <Form.Item name="producer" rules={[resolver]}>
                  <TeSelect
                    showSearch
                    options={users?.map((x: any) => ({
                      label: x?.fullName,
                      value: x?.id,
                    }))}
                    filterOption={search}
                  />
                </Form.Item>
              </Global.FieldBlock>

              <Global.FieldBlock>
                <Global.FieldTitle>{'برنامه'}</Global.FieldTitle>
                <Form.Item name="program" rules={[resolver]}>
                  <TeSelect
                    showSearch
                    options={programs?.map((x: any) => ({
                      label: x?.name,
                      value: x?.id,
                    }))}
                    filterOption={search}
                  />
                </Form.Item>
              </Global.FieldBlock>

              <Global.FieldBlock>
                <Global.FieldTitle>
                  {'تاریخ و ساعت شروع آفیش'}
                </Global.FieldTitle>
                <Form.Item name="fromDate" rules={[resolver]}>
                  <TeDatePicker
                    showTime={{ format: 'HH:mm' }}
                    format="YYYY-MM-DD (HH:mm)"
                  />
                </Form.Item>
              </Global.FieldBlock>

              <Global.FieldBlock>
                <Global.FieldTitle>
                  {'تاریخ و ساعت پایان آفیش'}
                </Global.FieldTitle>
                <Form.Item name="toDate" rules={[resolver]}>
                  <TeDatePicker
                    showTime={{ format: 'HH:mm' }}
                    format="YYYY-MM-DD (HH:mm)"
                  />
                </Form.Item>
              </Global.FieldBlock>

              <Wide>
                <Global.FieldTitle>{'توضیحات'}</Global.FieldTitle>
                <Form.Item name="description" rules={[resolver]}>
                  <TeTextArea />
                </Form.Item>
              </Wide>

              <Wide>
                <Form.Item name="crew" rules={[resolver]}>
                  <CrewField />
                </Form.Item>
              </Wide>
            </BasicInfoGrid>

            <EquipmentInfoContainer>
              <Form.Item name="equipments" rules={[resolver]}>
                <EquipmentField />
              </Form.Item>
            </EquipmentInfoContainer>
          </MainInfoContainer>
        </Form>
      </ContentBody.Scrollable>

      <ContentBody.Fixed>
        <ActionBar>
          <ConfirmModal
            title="انصراف"
            message="مطمئنی نمی خوای آفیش رو ذخیره کنی؟"
            onConfirm={() => leave()}>
            <Button type="default" danger shape="round" htmlType="button">
              <ButtonContent>
                <IoReturnUpForwardOutline size={18} />
                <div className="label">{'بازگشت'}</div>
              </ButtonContent>
            </Button>
          </ConfirmModal>

          <Button
            type="default"
            shape="round"
            onClick={() => save(1)}
            htmlType="submit">
            <ButtonContent>
              <IoSaveOutline size={18} />
              <div className="label">{'ذخیره آفیش'}</div>
            </ButtonContent>
          </Button>

          <Button type="primary" shape="round" htmlType="submit">
            <ButtonContent onClick={() => save(2)}>
              <IoPrintOutline size={18} />
              <div className="label">{'ثبت خروج و پرینت'}</div>
            </ButtonContent>
          </Button>
        </ActionBar>
      </ContentBody.Fixed>
    </ContentBody>
  );
};

const ActionBar = styled(Global.ActionBar)`
  height: 3rem;
  border-top: 1px solid var(--cart-border-color);
`;

const ButtonContent = styled.div`
  ${Global.FLEX_RCC}
  gap: 0.5rem;

  .label {
    font-size: 0.8rem;
    transform: translateY(2px);
  }
`;

const BasicInfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  padding: 1rem 1rem 0 1rem;
  border-bottom: 1px solid var(--cart-border-color);
  column-gap: 0.5rem;
  row-gap: 0;
`;

const MainInfoContainer = styled.div`
  display: block;
  /* justify-content: flex-start;
  align-items: flex-start; */
  min-height: calc(100vh - 17.2rem);
`;

const CrewInfoContainer = styled.div`
  ${Global.FLEX_RCS};
  gap: 0.5rem;
  position: relative;
  padding: 0.5rem;
  border-bottom: 1px solid var(--cart-border-color);
`;

const EquipmentInfoContainer = styled.div`
  width: 100%;
  min-height: calc(100vh - 17rem);
  padding: 1rem;
`;

const Wide = styled(Global.FieldBlock)`
  grid-column: 1/6;
`;
export default Offish;
