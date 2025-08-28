import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import * as Global from '../../global';
import { IoPersonAddOutline, IoTrashOutline } from 'react-icons/io5';
import TeSelect from '../../components/wrappers/Input/TeSelect';
import { GetRolesList, getUserList } from '../../service';
import { Button, Popover } from 'antd';
import { v4 as uuidv4 } from 'uuid';

export interface ICrewFiled {
  value?: any;
  onChange?: (props: any) => void;
}

const CrewField: React.FC<ICrewFiled> = ({ value = [], onChange }) => {
  const initRef = useRef(true);
  const [showForm, setShowForm] = useState(false);
  const [formState, setFormState] = useState<any>({});
  const [selectedUsers, setSelectedUser] = useState([]);

  useEffect(() => {
    if (initRef.current && value.length !== 0) {
      setSelectedUser(value?.map((x: any) => ({ ...x, key: uuidv4() })));
      initRef.current = false;
    }
  }, [value]);

  const submit = () => {
    if (formState?.userId) {
      const next = [...selectedUsers, { ...formState, key: uuidv4() }];
      setSelectedUser(next);
      setFormState({});
      setShowForm(false);
      onChange && onChange(next);
    }
  };

  const close = () => {
    setFormState({});
    setShowForm(false);
  };

  const remove = (key: string) => {
    const next = selectedUsers.filter((x) => x.key !== key);
    setSelectedUser(next);
    onChange && onChange(next);
  };

  const [roles, setRoles] = useState([]);
  const [users, setUsers] = useState([]);

  const loadData = async () => {
    const [_users, _roles] = await Promise.all([
      getUserList({}),
      GetRolesList({}),
    ]);

    setUsers(_users?.list);
    setRoles(_roles?.list);
  };

  useEffect(() => {
    loadData();
    setSelectedUser([]);
  }, []);

  const search = (input: any, option: any) =>
    option?.label?.toLowerCase().includes(input.toLowerCase());

  return (
    <Container>
      {selectedUsers.map((x: any, index) => {
        const user = users.find((u) => u.id === x.userId);
        const role = roles.find((r) => r.id === x.roleId);

        return (
          <ListItem key={x.key}>
            <div className="user">{user.fullName}</div>
            <div className="role">{`(${
              role?.name || user?.role?.name || user?.role || ''
            })`}</div>

            <div className="remove" onClick={() => remove(x?.key)}>
              <IoTrashOutline size={16} />
            </div>
          </ListItem>
        );
      })}

      <Popover
        open={showForm}
        content={
          <FormContainer>
            <Global.FieldBlock>
              <Global.FieldTitle>{'تحویل گیرنده'}</Global.FieldTitle>
              <TeSelect
                value={formState.userId}
                placeholder="تحویل گیرنده"
                showSearch
                options={users.map((x: any) => ({
                  value: x.id,
                  label: x.fullName,
                }))}
                filterOption={search}
                onChange={(userId: string) =>
                  setFormState({ ...formState, userId })
                }
              />
            </Global.FieldBlock>

            <Global.FieldBlock>
              <Global.FieldTitle>{'سمت'}</Global.FieldTitle>
              <TeSelect
                value={formState.roleId}
                placeholder="سمت"
                showSearch
                options={roles.map((x: any) => ({
                  value: x.id,
                  label: x.name,
                }))}
                filterOption={search}
                onChange={(roleId: string) =>
                  setFormState({ ...formState, roleId })
                }
              />
            </Global.FieldBlock>

            <ActionBar>
              <Button
                type="primary"
                size="small"
                danger
                onClick={() => close()}>
                {'انصراف'}
              </Button>

              <Button type="primary" size="small" onClick={submit}>
                {'ثبت'}
              </Button>
            </ActionBar>
          </FormContainer>
        }>
        <AddBtn onClick={() => setShowForm(true)}>
          <IoPersonAddOutline size={18} />
          <div className="label">{'افزودن تحویل گیرنده'}</div>
        </AddBtn>
      </Popover>
    </Container>
  );
};

const Container = styled.div`
  ${Global.FLEX_RCS};
  width: 100%;
  gap: 0.5rem;
  flex-wrap: wrap;
`;

const ActionBar = styled(Global.ActionBar)`
  ${Global.FLEX_RCE};
  height: 2rem;
  padding: 1rem 0 0 0;
`;

const Btn = styled(Button)`
  ${Global.FLEX_RCS};
  gap: 0.5rem;
  border: 2px solid var(--text-color-tint);
  color: var(--text-color-tint);
  border-radius: 1rem;
  background-color: transparent;
  padding: 0 0.5rem;

  .label {
    transform: translateY(2px);
  }
`;

const AddBtn = styled(Btn)`
  height: calc(2rem - 2px);
`;

const FormContainer = styled.div`
  padding: 0.25rem;
  background-color: var(--bkg-color);
  border-radius: 0.75rem;
  min-width: 20rem;

  .ant-select {
    border: none !important;
    background-color: var(--cart-border-color);
  }
`;

const ListItem = styled.div`
  ${Global.FLEX_RCS};
  gap: 0.25rem;
  height: 2rem;
  width: fit-content;
  background-color: var(--input-bg-color);
  padding: 0.25rem;
  border-radius: 1rem;
  font-size: 0.75rem;

  .user {
    font-weight: 600;
  }

  .role {
  }

  .remove {
    ${Global.FLEX_CCC};
    background-color: transparent;
    border: none;
    color: var(--danger-color);
    cursor: pointer;
    width: 1.5rem;
    height: 1.5rem;
    border-radius: 100%;

    &:hover {
      background-color: var(--danger-color-tint);
    }
  }
`;
export default CrewField;
