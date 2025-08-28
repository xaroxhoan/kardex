import {
  GetCategoriesList,
  GetCompaniesList,
  GetPlacesList,
  GetSingleEquipment,
  UpsertEquipment as upsert,
} from '../../../../service';
import yup from '../../../../config/yup';
import { useEffect, useState } from 'react';
import { useYupResolver } from '../../../../hook';
import { Button, Checkbox, Form } from 'antd';
import * as Global from '../../../../global';
import styled from 'styled-components';
import TeInput from '../../../../components/wrappers/Input/TeInput';
import ModalWrapper from '../../../../components/wrappers/Modal/ModalWrapper';
import TeSelect from '../../../../components/wrappers/Input/TeSelect';
import { EquipmentStatusType as StatusTypes } from '../../../../model/equipment-status';
import TeTextArea from '../../../../components/wrappers/Input/TeTextArea';

const schema = yup.object({
  code: yup.string().required(),
  model: yup.string(),
  amval: yup.string(),
  fanni: yup.string(),
  serial: yup.string(),
  status: yup.number(),
  description: yup.string().nullable(),
  companyId: yup.string(),
  categoryId: yup.string(),
  placeId: yup.string(),
  unique: yup.boolean(),
});

const UpsertEquipment: React.FC<any> = ({ id, onConfirm, ...props }) => {
  const [info, setInfo] = useState(props);
  const [categories, setCategories] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [places, setPlaces] = useState([]);
  const [form] = Form.useForm();
  const resolver = useYupResolver(schema, form.getFieldsValue);

  const loadItem = async () => {
    const { company, category, place, ...equipment } =
      await GetSingleEquipment(id);

    form.setFieldsValue({
      ...equipment,
      companyId: company?.id,
      categoryId: category?.id,
      placeId: place?.id,
    });
  };

  useEffect(() => {
    if (id) {
      loadItem();
    } else {
      form.resetFields();
    }
  }, [id]);

  useEffect(() => {
    setInfo(props);
  }, [props.open]);

  const handleConfirm = async () => {
    try {
      await form.validateFields();
      let data = await form.getFieldsValue();
      if (id) {
        data = { ...data, id };
      }
      await upsert(data);
      onConfirm && onConfirm();
    } catch (err) {}
  };

  const loadData = async () => {
    const [_cat, _co, _places] = await Promise.all([
      GetCategoriesList({}),
      GetCompaniesList({}),
      GetPlacesList({}),
    ]);

    setCategories([
      { label: 'همه', value: 'none' },
      ..._cat?.list?.map(({ id, name }: any) => ({ label: name, value: id })),
    ]);

    setCompanies([
      { value: 'none', label: 'همه' },
      ..._co?.list?.map(({ id, name }: any) => ({ label: name, value: id })),
    ]);

    setPlaces([
      { value: 'none', label: 'همه' },
      ..._places?.list?.map(({ id, name }: any) => ({
        label: name,
        value: id,
      })),
    ]);
  };

  useEffect(() => {
    loadData();
  }, []);

  const search = (input: any, option: any) =>
    option?.label?.toLowerCase().includes(input.toLowerCase());

  return (
    <ModalWrapper {...info} onCancel={onConfirm}>
      <Form form={form}>
        <Grid>
          <Global.FieldBlock>
            <Global.FieldTitle>مدل دستگاه</Global.FieldTitle>
            <Form.Item name="model" rules={[resolver]}>
              <TeInput toggleDir={true} />
            </Form.Item>
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle $required={true}>{'کد'}</Global.FieldTitle>
            <Form.Item name="code" rules={[resolver]}>
              <TeInput ltr={true} />
            </Form.Item>
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle>{'کد اموال'}</Global.FieldTitle>
            <Form.Item name="amval" rules={[resolver]}>
              <TeInput ltr={true} />
            </Form.Item>
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle>{'کد فنی'}</Global.FieldTitle>
            <Form.Item name="fanni" rules={[resolver]}>
              <TeInput ltr={true} />
            </Form.Item>
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle>{'سریال'}</Global.FieldTitle>
            <Form.Item name="serial" rules={[resolver]}>
              <TeInput ltr={true} />
            </Form.Item>
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle>{'وضعیت'}</Global.FieldTitle>
            <Form.Item name="status" rules={[resolver]}>
              <TeSelect
                options={StatusTypes.map(
                  ({ Name_situation: label, No: value }: any) => ({
                    value,
                    label,
                  })
                )}
              />
            </Form.Item>
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle>{'شرکت سازنده'}</Global.FieldTitle>
            <Form.Item name="companyId" rules={[resolver]}>
              <TeSelect showSearch options={companies} filterOption={search} />
            </Form.Item>
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle>{'دسته بندی'}</Global.FieldTitle>
            <Form.Item name="categoryId" rules={[resolver]}>
              <TeSelect showSearch options={categories} filterOption={search} />
            </Form.Item>
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle>{'مکان استفاده'}</Global.FieldTitle>
            <Form.Item name="placeId" rules={[resolver]}>
              <TeSelect showSearch options={places} filterOption={search} />
            </Form.Item>
          </Global.FieldBlock>

          <DescriptionBlock>
            <Form.Item name="unique" rules={[resolver]} valuePropName="checked">
              <Checkbox>
                {'فقط یک نمونه از این دستگاه در تجهیزات موجود است'}
              </Checkbox>
            </Form.Item>
          </DescriptionBlock>

          <DescriptionBlock>
            <Global.FieldTitle>{'توضیحات'}</Global.FieldTitle>
            <Form.Item name="description" rules={[resolver]}>
              <TeTextArea />
            </Form.Item>
          </DescriptionBlock>
        </Grid>
      </Form>

      <Global.ActionBar>
        <Button type="primary" htmlType="button" onClick={handleConfirm}>
          ثبت
        </Button>
      </Global.ActionBar>
    </ModalWrapper>
  );
};
const Grid = styled(Global.Grid)`
  grid-template-columns: 1fr 1fr 1fr;
  padding: 1rem 1rem 0 1rem;
  row-gap: 0;
`;

const DescriptionBlock = styled(Global.FieldBlock)`
  grid-column: 1/4;
  width: 100%;
`;
export default UpsertEquipment;
