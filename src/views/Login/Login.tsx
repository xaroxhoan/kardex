import styled from 'styled-components';
import * as Global from '../../global';
import { useEffect, useRef, useState } from 'react';
import { getUserList } from '../../service';
import TeSelect from '../../components/wrappers/Input/TeSelect';
import { LOGO } from './_LOGO';
import { useDispatch } from 'react-redux';
import { setLogin } from '../../store/auth';
import yup from '../../config/yup';
import { useYupResolver } from '../../hook';
import { Form } from 'antd';
import { IoEyeOffOutline, IoEyeOutline } from 'react-icons/io5';
import { Buffer } from 'buffer';
import { toast } from 'react-toastify';
import { Dict } from '../../contants';
import Password from '../../components/Password';

const schema = yup.object({
  user: yup.string().required(),
  password: yup.string().required(),
});

const Login: React.FC<any> = () => {
  const [users, setUsers] = useState([]);
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const resolver = useYupResolver(schema, form.getFieldsValue);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const { list } = await getUserList({});
    setUsers(list?.filter((u: any) => u.isFanni));
  };

  const search = (input: any, option: any) =>
    option?.label?.toLowerCase().includes(input.toLowerCase());

  const handleSubmit = async () => {
    try {
      await form?.validateFields();
      const { user } = form.getFieldsValue();
      login(user);
    } catch (err) {}
  };

  const login = (userId: any) => {
    const { deletedAt, createdAt, updatedAt, ...user } = users.find(
      (x) => x.id === userId
    );
    console.log({ user });
    const password = Buffer?.from(form.getFieldValue('password')).toString(
      'hex'
    );
    if (password !== user.password) {
      toast(Dict.WRONG_PASS_USERNAME, {
        type: 'error',
        position: 'bottom-left',
      });
    } else {
      dispatch(setLogin({ ...user }));
    }
  };

  return (
    <Container>
      <Wrpper>
        <Form form={form}>
          <Global.FieldBlock>
            <Global.FieldTitle $required={true}>
              مسئول تجهیزات
            </Global.FieldTitle>

            <Form.Item name="user" rules={[resolver]}>
              <TeSelect
                showSearch
                options={users?.map(({ fullName, id }: any) => ({
                  label: fullName,
                  value: id,
                }))}
                filterOption={search}
              />
            </Form.Item>

            <Global.FieldBlock>
              <PasswordTilteContainer>
                <Global.FieldTitle $required={true}>
                  {'کلمه عبور '}
                </Global.FieldTitle>

                <div className="sub">
                  {'(به صورت پیشفرض کلمه عبور 123456 است)'}
                </div>
              </PasswordTilteContainer>

              <Form.Item name="password" rules={[resolver]}>
                <Password />
              </Form.Item>
            </Global.FieldBlock>
          </Global.FieldBlock>
        </Form>

        <Button onClick={handleSubmit}>{'وارد شوید'}</Button>
      </Wrpper>
    </Container>
  );
};

const PasswordTilteContainer = styled.div`
  ${Global.FLEX_RCS};
  gap: 0.25rem;

  .sub {
    font-size: 0.75rem;
  }
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  height: 100vh;
  padding: 12rem 0;
`;

const Wrpper = styled.div`
  width: 100%;
  max-width: 350px;
  padding: 2rem 1rem 3rem 1rem;
  background-color: var(--bg-color);
  border-radius: 1rem;
`;

const ImgWrapper = styled.div`
  padding: 1rem 0;
  ${Global.FLEX_RCC};
`;

const Logo = styled.img.attrs({
  src: LOGO,
})`
  width: 4rem;
  height: 4rem;
`;

const Button = styled.button`
  ${Global.FLEX_CCC};
  height: 2rem;
  width: 100%;
  margin-top: 2rem;
  border: none;
  color: var(--bkg-color);
  background-color: var(--primary-color);
  cursor: pointer;
  border-radius: 0.25rem;
`;

export default Login;
