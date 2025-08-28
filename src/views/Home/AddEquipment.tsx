import { useEffect, useState } from 'react';
import ModalWrapper from '../../components/wrappers/Modal/ModalWrapper';
import { Button, Form } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { IStore } from '../../store/store';
import yup from '../../config/yup';
import { useYupResolver } from '../../hook';
import * as Global from '../../global';
import TeTextArea from '../../components/wrappers/Input/TeTextArea';
import EquipmentField from '../Offish/EquipmentField';
import styled from 'styled-components';
import { addOffishEquipments } from '../../service';

const schema = yup.object({
  description: yup.string(),
  eqList: yup.array(),
});

const AddEquipments: React.FC<any> = ({ show = false, offishId, onClose }) => {
  const [state, setState] = useState({
    open: false,
    title: 'اصلاحیه آفیش',
  });
  const [form] = Form.useForm();
  const { user } = useSelector((s: IStore) => s.auth);
  const resolver = useYupResolver(schema, form.getFieldsValue);

  const open = () => setState({ ...state, open: true });

  const close = () => {
    setState({ ...state, open: false });
    onClose && onClose();
  };

  useEffect(() => {
    if (show) {
      open();
    }
  }, [show]);

  const save = async () => {
    try {
      await form.validateFields();
      let data = await form.getFieldsValue();
      await addOffishEquipments({ ...data, userId: user?.id, offishId });
      close();
    } catch (err) {}
  };

  return (
    <ModalWrapper {...state} onCancel={close}>
      <Container>
        <Form form={form}>
          <Global.FieldBlock>
            <Global.FieldTitle>{'توضیحات'}</Global.FieldTitle>
            <Form.Item name="description" rules={[resolver]}>
              <TeTextArea />
            </Form.Item>
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Form.Item name="eqList" rules={[resolver]}>
              <EquipmentField listHeight="10rem" grid={false} />
            </Form.Item>
          </Global.FieldBlock>
        </Form>

        <Global.ActionBar>
          <Button type="primary" htmlType="submit" onClick={save}>
            {'ثبت'}
          </Button>
        </Global.ActionBar>
      </Container>
    </ModalWrapper>
  );
};

const Container = styled.div`
  max-width: 900px;
  width: 100%;
`;
export default AddEquipments;
