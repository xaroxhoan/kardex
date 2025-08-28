import { useEffect, useMemo, useState } from 'react';
import { getUserList, removeUser, resetPassword } from '../../../../service';
import styled from 'styled-components';
import * as Global from '../../../../global';
import { Breadcrumb, Spin } from 'antd';
import TeTable from '../../../../components/wrappers/Table/TeTable';
import ContentBody from '../../../../components/ContentBody';
import TeInput from '../../../../components/wrappers/Input/TeInput';
import { Dict } from '../../../../contants';
import AddBtn from '../../../../components/AddBtn';
import ConfirmModal from '../../../../components/wrappers/Modal/ConfirmModal';
import DeleteBtn from '../../../../components/DeleteBtn';
import EditBtn from '../../../../components/EdtitBtn';
import UpsertUser from './UpsertUser';
import FilterBtn from '../../../../components/FilterBtn';
import UserFilter from './UserFilter';
import ResetPasswordBtn from '../../../../components/ResetPasswordBtn';
import { useSelector } from 'react-redux';
import { IStore } from '../../../../store/store';

const Users = () => {
  const breadCrumbs = [{ title: Dict.BASICE_INFO }];
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [list, setList] = useState([]);
  const [query, setQuery] = useState({
    size: 24,
    offset: 1,
    keyword: '',
    status: 'none',
    empType: 'none',
    unit: 'none',
  });

  const [upsert, setUpsert] = useState({
    id: null,
    title: '',
    open: false,
  });

  const { user } = useSelector((s: IStore) => s.auth);

  const loadUsers = async () => {
    const { list, total } = await getUserList(query);
    setLoading(false);
    setList(list);
    setTotal(total);
  };

  useEffect(() => {
    loadUsers();
  }, [query]);

  const handleInsert = () => {
    setUpsert({ id: null, open: true, title: Dict.ADD });
  };

  const handleRemove = async (id: string) => {
    await removeUser(id);
    await loadUsers();
  };

  const handleReset = async (id: string) => {
    await resetPassword(id);
    await loadUsers();
  };

  const handleUpdate = (id: string) => {
    setUpsert({ id, open: true, title: Dict.EDIT });
  };

  const columns = useMemo(
    () => [
      {
        title: 'نام',
        dataIndex: 'fullName',
        key: 'fullName',
        render: (_: any, item: any) => <span>{item?.fullName}</span>,
      },
      {
        title: 'عنوان شغلی',
        dataIndex: 'role',
        key: 'role',
        render: (_: any, item: any) => <span>{item?.role?.name}</span>,
      },
      {
        title: 'شماره کارمندی',
        dataIndex: 'empNumber',
        key: 'empNumber',
        render: (_: any, item: any) => <span>{item?.empNumber}</span>,
      },
      {
        title: 'واحد',
        dataIndex: 'unit',
        key: 'unit',
        render: (_: any, item: any) => <span>{item?.unit?.name}</span>,
      },
      {
        title: '',
        dataIndex: 'action',
        key: 'action',
        render: (_, item: any) => {
          return (
            <Global.ActionBar>
              {user?.isAdmin && (
                <ConfirmModal
                  title="ریست کلمه عبور"
                  message="مطمئنی می خوای کلمه عبور رو ریست کنی؟"
                  onConfirm={() => handleReset(item.id)}>
                  <ResetPasswordBtn />
                </ConfirmModal>
              )}

              <ConfirmModal onConfirm={() => handleRemove(item.id)}>
                <DeleteBtn />
              </ConfirmModal>

              <EditBtn onClick={() => handleUpdate(item.id)} />
            </Global.ActionBar>
          );
        },
      },
    ],
    [list]
  );

  const onModalClose = async () => {
    setUpsert({ open: false, id: null, title: '' });
    await loadUsers();
  };

  return (
    <>
      <UpsertUser {...upsert} onConfirm={onModalClose} />

      <ContentBody>
        <ContentBody.Fixed>
          <Global.HeaderBar>
            <Global.HBStart>
              <Breadcrumb
                separator={<Global.BreadCrumbSeparator />}
                items={breadCrumbs}
              />
            </Global.HBStart>

            <Center>
              <TeInput
                placeholder={Dict.SEARCH}
                type="text"
                onChange={(e) =>
                  setQuery({ ...query, keyword: e?.target?.value })
                }
              />
            </Center>

            <Global.HBEnd>
              <AddBtn onClick={handleInsert} />

              <UserFilter {...{ query, setQuery }}>
                <FilterBtn />
              </UserFilter>
            </Global.HBEnd>
          </Global.HeaderBar>
        </ContentBody.Fixed>

        <ContentBody.Scrollable>
          <ListWrapper>
            <Spin spinning={loading}>
              <TeTable
                columns={columns}
                dataSource={list}
                pagination={{
                  total,
                  size: query.size,
                  onChange: (offset: number) => setQuery({ ...query, offset }),
                }}
              />
            </Spin>
          </ListWrapper>
        </ContentBody.Scrollable>
      </ContentBody>
    </>
  );
};

const Wrpper = styled.div`
  flex: 2;
`;

const ListWrapper = styled(Wrpper)`
  height: 100%;
  flex: 3;
  border-left: 1px solid var(--cart-border-color);
`;

const FilterWrpper = styled.div`
  ${Global.FLEX_RCS};
  padding: 0.5rem 1rem;
  gap: 1rem;
  width: 100%;
`;

const Center = styled(Global.HBCenter)`
  flex: 2;
`;
export default Users;
