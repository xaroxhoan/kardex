import { Breadcrumb, Button, Input } from 'antd';
import ContentBody from '../../components/ContentBody';
import styled from 'styled-components';
import { BreadCrumbSeparator } from '../../global';
import { Dict } from '../../contants';
import * as Global from '../../global';
import TeSelect from '../../components/wrappers/Input/TeSelect';
import { useDispatch, useSelector } from 'react-redux';
import { setManager, toggleTheme, setHeight, setWidth } from '../../store/app';
import { useApiCallContext } from '../../contexts/ApiCallProvider';
import { useEffect, useMemo, useState } from 'react';
import { IoColorPaletteOutline, IoPrintOutline } from 'react-icons/io5';
import { SiAwsamplify, SiMicrosoftaccess } from 'react-icons/si';
import { LuDatabaseBackup } from 'react-icons/lu';
import { BsDatabaseDown } from 'react-icons/bs';
import TeInput from '../../components/wrappers/Input/TeInput';
import { getUserList } from '../../service';
import AccessFile from './AccessFile';
import { toast } from 'react-toastify';

const Setting: React.FC<any> = () => {
  const { ipcRenderer } = useApiCallContext();
  const { theme, manager, height, width } = useSelector((s: any) => s.app);
  const { user } = useSelector((s: any) => s.auth);
  const dispatch = useDispatch();
  const crumbs = [{ title: Dict.SETTINGS }];
  const [users, setUsers] = useState([]);
  const [show, setShow] = useState(false);
  const [password, setPassword] = useState();

  const loadUsers = async () => {
    const { list } = await getUserList({});
    setUsers(list);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleManager = (e: any) => {
    const { id, fullName } = users.find((u) => e === u.id);
    dispatch(setManager({ id, fullName } as any));
  };

  const handlePassword = () => {
    if (password === 'pass1919') {
      setShow(true);
    } else {
      toast(Dict.WRONG_PASS_USERNAME, {
        type: 'error',
        position: 'bottom-left',
      });
    }
  };

  const search = (input: any, option: any) =>
    option?.label?.toLowerCase().includes(input.toLowerCase());

  return (
    <ContentBody>
      <ContentBody.Fixed>
        <Header>
          <Breadcrumb separator={<BreadCrumbSeparator />} items={crumbs} />
        </Header>
      </ContentBody.Fixed>

      <ContentBody.Scrollable>
        <Container>
          <SettingLabelContainer>
            <IoPrintOutline size={20} />
            <Title>{'تنظیمات پرینت'}</Title>
          </SettingLabelContainer>
          <Section>
            <Global.FieldBlock>
              <SubTitle>{'مدیر واحد پشتیبانی فنی'}</SubTitle>
              <TeSelect
                showSearch
                value={manager?.id}
                onChange={handleManager}
                filterOption={search}
                options={users.map((x) => ({ value: x.id, label: x.fullName }))}
              />
            </Global.FieldBlock>
          </Section>

          {user?.isAdmin && (
            <>
              <SettingLabelContainer>
                <IoColorPaletteOutline size={20} />
                <Title>{'تنظیمات ظاهری'}</Title>
              </SettingLabelContainer>
              <Section>
                <Global.FieldBlock>
                  <SubTitle>{'انتخاب تم'}</SubTitle>

                  <ThemeSelector
                    value={theme}
                    options={[
                      { label: 'تیره', value: 'dark' },
                      { label: 'روشن', value: 'light' },
                    ]}
                    onChange={() => dispatch(toggleTheme())}
                  />
                </Global.FieldBlock>

                <Global.FieldBlock>
                  <SubTitle>{'عرض کمینه'}</SubTitle>
                  <SettingInput
                    type="number"
                    ltr={true}
                    value={width}
                    onChange={(e: any) => dispatch(setWidth(e?.target?.value))}
                  />
                </Global.FieldBlock>

                <Global.FieldBlock>
                  <SubTitle>{'ارتفاع کمینه'}</SubTitle>
                  <SettingInput
                    type="number"
                    ltr={true}
                    value={height}
                    onChange={(e: any) => dispatch(setHeight(e?.target?.value))}
                  />
                </Global.FieldBlock>
              </Section>

              <SettingLabelContainer>
                <SiMicrosoftaccess size={20} />
                <Title>{'بازیابی اطلاعات از فایل اکسس'}</Title>
              </SettingLabelContainer>

              <AccessFileSection>
                <AccessFile />
              </AccessFileSection>

              <SettingLabelContainer>
                <LuDatabaseBackup size={20} />
                <Title>{'بازنشانی پایگاه داده'}</Title>
              </SettingLabelContainer>
              <Section></Section>

              <SettingLabelContainer>
                <BsDatabaseDown size={20} />
                <Title>{'تهیه نسخه پشتیبان از پایگاه داده'}</Title>
              </SettingLabelContainer>
              <Section></Section>
            </>
          )}
        </Container>
      </ContentBody.Scrollable>
    </ContentBody>
  );
};

const Container = styled.div`
  padding: 1rem;
`;

const Header = styled.div`
  ${Global.FLEX_RCB};
  height: 3rem;
`;

const SettingLabelContainer = styled.div`
  ${Global.FLEX_RCS};
  gap: 1rem;
  border-bottom: 1px solid var(--cart-border-color);
  color: var(--text-color);
`;

const Section = styled.div`
  color: var(--text-color);
  padding: 1rem;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
`;

const SubSection = styled.div`
  ${Global.FLEX_RCS};
  height: 2rem;
  color: var(--text-color);
  gap: 1.5rem;
  width: 100%;
`;

const Title = styled.div`
  font-size: 0.9rem;
  font-weight: 600;
  width: fit-content;
  height: 1.5rem;
  ${Global.FLEX_RCS};
`;
const SubTitle = styled(Title)`
  font-size: 0.8rem;
  width: 150px;
`;

const ThemeSelector = styled(TeSelect)``;

const SettingInput = styled(TeInput)`
  width: 15rem !important;
  flex: auto !important;
`;

const AccessFileSection = styled.div`
  padding: 1rem;
`;

const PasswordContainer = styled.div`
  ${Global.FLEX_CCC}
  height: 15rem;
  gap: 1rem;

  .wrapper {
    max-width: 300px;
    width: 100%;

    .ant-input-password {
      margin-bottom: 1rem;
      direction: ltr;
    }

    input {
      background-color: transparent !important;
      border: none !important;
      outline: none !important;
      direction: ltr;
      text-align: left;
    }

    button {
      width: 100%;
    }
  }
`;

export default Setting;
