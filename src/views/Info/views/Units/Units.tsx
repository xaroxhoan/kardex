import { useEffect, useMemo, useRef, useState } from 'react';
import { getUnitList, removeUnit, upsertUnit } from '../../../../service/units';
import styled from 'styled-components';
import TeTable from '../../../../components/wrappers/Table/TeTable';
import { Breadcrumb, Spin } from 'antd';
import * as Global from '../../../../global';
import ConfirmModal from '../../../../components/wrappers/Modal/ConfirmModal';
import DeleteBtn from '../../../../components/DeleteBtn';
import EditBtn from '../../../../components/EdtitBtn';
import ModalWrapper from '../../../../components/wrappers/Modal/ModalWrapper';
import UpsertUnit from './UpsertUnit';
import { Dict } from '../../../../contants';
import { useElementDimension } from '../../../../hook/useElementDimension';
import ContentBody from '../../../../components/ContentBody';
import TeInput from '../../../../components/wrappers/Input/TeInput';
import AddBtn from '../../../../components/AddBtn';
import FilterBtn from '../../../../components/FilterBtn';

const Units = () => {
  const breadCrumbs = [{ title: Dict.BASICE_INFO }, { title: Dict.UNIT }];
  const [loading, setLoading] = useState(true);
  const [list, setList] = useState([]);
  const [total, setTotal] = useState(0);
  const [query, setQuery] = useState({
    offset: 1,
    size: 24,
    keyword: '',
  });
  const [editInfo, setEditInfo] = useState({
    id: null,
    open: false,
    title: '',
  });
  const ref = useRef(null);
  const [width, hieght] = useElementDimension(ref);

  const fetchData = async () => {
    const { list, total } = await getUnitList(query);
    setList(list);
    setTotal(total);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [query]);

  const handleRemove = async (id: string) => {
    await removeUnit(id);
    await fetchData();
  };

  const handleUpsert = (id: string) => {
    setEditInfo({ id, open: true, title: Dict.EDIT });
  };

  const handleInsert = () => {
    setEditInfo({ id: null, open: true, title: Dict.EDIT });
  };

  const handleDialogConfirm = async (data: any) => {
    await upsertUnit(data);
    setEditInfo({ id: null, open: false, title: '' });
    await fetchData();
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

              <EditBtn onClick={() => handleUpsert(item.id)} />
            </Global.ActionBar>
          );
        },
      },
    ],
    [list]
  );

  return (
    <>
      <ModalWrapper
        {...editInfo}
        onCancel={() => setEditInfo({ ...editInfo, open: false })}>
        <UpsertUnit id={editInfo?.id} onConfirm={handleDialogConfirm} />
      </ModalWrapper>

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
          <ListWrapper ref={ref}>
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

const FormWrapper = styled(Wrpper)``;

const ListWrapper = styled(Wrpper)`
  height: 100%;
  flex: 3;
  border-left: 1px solid var(--cart-border-color);
`;

export default Units;
