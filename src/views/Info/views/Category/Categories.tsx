import { useEffect, useMemo, useState } from 'react';
import {
  GetCategoriesList,
  RemoveCategory,
} from '../../../../service/categories';
import * as Global from '../../../../global';
import { Breadcrumb, Input, Spin } from 'antd';
import TeTable from '../../../../components/wrappers/Table/TeTable';
import ContentBody from '../../../../components/ContentBody';
import TeInput from '../../../../components/wrappers/Input/TeInput';
import AddBtn from '../../../../components/AddBtn';
import { Dict } from '../../../../contants';
import ConfirmModal from '../../../../components/wrappers/Modal/ConfirmModal';
import DeleteBtn from '../../../../components/DeleteBtn';
import EditBtn from '../../../../components/EdtitBtn';
import UpsertCategory from './UpsertCategory';

const Categories = () => {
  const breadCrumbs = [{ title: Dict.BASICE_INFO }];
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [list, setList] = useState([]);
  const [query, setQuery] = useState({
    size: 24,
    offset: 1,
    keyword: '',
  });

  const [upsert, setUpsert] = useState({
    id: null,
    title: '',
    open: false,
  });

  const handleInsert = () => {
    setUpsert({ id: null, open: true, title: Dict.ADD });
  };

  const handleUpdate = (id: string) => {
    setUpsert({ id, open: true, title: Dict.EDIT });
  };

  const handleRemove = async (id: string) => {
    await RemoveCategory(id);
    await loadCategories();
  };

  const onModalClose = async () => {
    setUpsert({ open: false, id: null, title: '' });
    await loadCategories();
  };

  useEffect(() => {
    loadCategories();
  }, [query]);

  const loadCategories = async () => {
    const { list, total } = await GetCategoriesList(query);
    setLoading(false);
    setList(list);
    setTotal(total);
  };

  const columns = useMemo(
    () => [
      {
        title: 'عنوان',
        dataIndex: 'name',
        key: 'name',
        render: (_: any, item: any) => <span>{item.name}</span>,
      },
      {
        title: 'کد',
        dataIndex: 'code',
        key: 'code',
        render: (_: any, item: any) => <span>{item.code}</span>,
      },
      {
        title: '',
        dataIndex: 'action',
        key: 'action',
        render: (_, item: any) => {
          return (
            <Global.ActionBar>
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

  return (
    <>
      <UpsertCategory onConfirm={onModalClose} {...upsert} />
      <ContentBody>
        <ContentBody.Fixed>
          <Global.HeaderBar>
            <Global.HBStart>
              <Breadcrumb
                separator={<Global.BreadCrumbSeparator />}
                items={breadCrumbs}
              />
            </Global.HBStart>

            <Global.HBCenter>
              <TeInput
                type="text"
                placeholder={Dict.SEARCH}
                onChange={(e) =>
                  setQuery({ ...query, keyword: e.target.value })
                }
              />
            </Global.HBCenter>

            <Global.HBEnd>
              <AddBtn onClick={handleInsert} />
            </Global.HBEnd>
          </Global.HeaderBar>
        </ContentBody.Fixed>

        <ContentBody.Scrollable>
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
        </ContentBody.Scrollable>
      </ContentBody>
    </>
  );
};
export default Categories;
