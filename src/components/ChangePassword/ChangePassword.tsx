import styled from 'styled-components';
import * as Global from '../../global';
import React, { useMemo, useState } from 'react';
import ModalWrapper from '../wrappers/Modal/ModalWrapper';
import yup from '../../config/yup';
import { useYupResolver } from '../../hook';
import { Form } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { IStore } from '../../store/store';
import { Buffer } from 'buffer';
import Password from '../Password';
import { Button as AntButton } from 'antd';
import { changePassword } from '../../service';
import { setLogin } from '../../store/auth';

const ChangePassword: React.FC<any> = ({}) => {
  const [state, setState] = useState({
    open: false,
    title: 'تغییر کلمه عبور',
  });
  const [form] = Form.useForm();
  const { user } = useSelector((s: IStore) => s.auth);
  const dispatch = useDispatch();

  const open = () => setState({ ...state, open: true });

  const close = () => setState({ ...state, open: false });

  const schema = useMemo(() => {
    return yup.object({
      current: yup
        .string()
        .required()
        .test(
          'current',
          'کلمه عبور فعلی درسیت نیست',
          (value, context) =>
            Buffer.from(value).toString('hex') === user.password
        ),
      password: yup.string().required(),
      confirm: yup
        .string()
        .required()
        .oneOf([yup.ref('password'), undefined], 'کلمه عبور مطابقت ندارد'),
    });
  }, [user]);

  const resolver = useYupResolver(schema, form.getFieldsValue);

  const handleSubmit = async () => {
    try {
      await form.validateFields();
      let { password } = await form.getFieldsValue();
      const _user = await changePassword({ id: user.id, password });
      dispatch(setLogin(_user));
      close();
    } catch (err) {}
  };

  return (
    <>
      <Button onClick={open}>{'تغییر کلمه عبور'}</Button>

      <ModalWrapper {...state} onCancel={close}>
        <Form form={form}>
          <Container>
            <Global.FieldBlock className="full-width">
              <Global.FieldTitle $required={true}>
                {'کلمه عبور فعلی'}
              </Global.FieldTitle>
              <Form.Item name="current" rules={[resolver]}>
                <Password />
              </Form.Item>
            </Global.FieldBlock>

            <Global.FieldBlock>
              <Global.FieldTitle $required={true}>
                {'کلمه عبور جدید'}
              </Global.FieldTitle>
              <Form.Item name="password" rules={[resolver]}>
                <Password />
              </Form.Item>
            </Global.FieldBlock>

            <Global.FieldBlock>
              <Global.FieldTitle $required={true}>
                {'تکرار کلمه عبور جدید'}
              </Global.FieldTitle>
              <Form.Item name="confirm" rules={[resolver]}>
                <Password />
              </Form.Item>
            </Global.FieldBlock>
          </Container>
        </Form>

        <Global.ActionBar>
          <AntButton
            htmlType="button"
            type="primary"
            onClick={handleSubmit}
            style={{ fontFamily: 'IRANSans' }}>
            {'ثبت'}
          </AntButton>
        </Global.ActionBar>
      </ModalWrapper>
    </>
  );
};

const Button = styled.button`
  cursor: pointer;
  background-color: transparent;
  border: none;
  outline: none;
  color: var(--primary-color);
`;
const Container = styled.div`
  padding: 0 1rem;
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 1rem;

  .full-width {
    grid-column: 1/3;
  }
`;

export default ChangePassword;
