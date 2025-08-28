import yup from '../../../../config/yup';
import { useEffect, useState } from 'react';
import { useYupResolver } from '../../../../hook';
import { Button, Form } from 'antd';
import {
  GetSingleCategory,
  UpsertCategory as upsert,
} from '../../../../service';
import * as Global from '../../../../global';
import styled from 'styled-components';
import TeInput from '../../../../components/wrappers/Input/TeInput';
import ModalWrapper from '../../../../components/wrappers/Modal/ModalWrapper';

const UpsertCategory: React.FC<any> = ({ id, onConfirm, ...props }) => {
  const [info, setInfo] = useState(props);
  const [form] = Form.useForm();
  const schema = yup.object({
    name: yup.string().required(),
    code: yup.string().required(),
  });
  const resolver = useYupResolver(schema, form.getFieldsValue);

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

  const loadItem = async () => {
    const { name, code } = await GetSingleCategory(id);
    form.setFieldsValue({ name, code });
  };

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

  return (
    <ModalWrapper {...info} onCancel={onConfirm}>
      <Form form={form}>
        <Grid>
          <Global.FieldBlock>
            <Global.FieldTitle $required={true}>{'عنوان'}</Global.FieldTitle>
            <Form.Item name="name" rules={[resolver]}>
              <TeInput type="text" />
            </Form.Item>
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle $required={true}>{'کد'}</Global.FieldTitle>
            <Form.Item name="code" rules={[resolver]}>
              <TeInput type="text" ltr={true} />
            </Form.Item>
          </Global.FieldBlock>
        </Grid>

        <Global.ActionBar>
          <Button type="primary" htmlType="button" onClick={handleConfirm}>
            ثبت
          </Button>
        </Global.ActionBar>
      </Form>
    </ModalWrapper>
  );
};
const Grid = styled(Global.Grid)`
  grid-template-columns: 1fr 1fr;
  padding: 1rem 1rem 0 1rem;
`;
export default UpsertCategory;
