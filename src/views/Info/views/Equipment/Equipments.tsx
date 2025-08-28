import { useEffect, useMemo, useState } from 'react';
import * as Global from '../../../../global';
import * as Styles from '../../styles';
import { Breadcrumb, Button, Input, Spin, Tag } from 'antd';
import TeTable from '../../../../components/wrappers/Table/TeTable';
import { GetEquipmentList, RemoveEquipment } from '../../../../service';
import styled from 'styled-components';
import ContentBody from '../../../../components/ContentBody';
import TeInput from '../../../../components/wrappers/Input/TeInput';
import { Dict } from '../../../../contants';
import ConfirmModal from '../../../../components/wrappers/Modal/ConfirmModal';
import DeleteBtn from '../../../../components/DeleteBtn';
import EditBtn from '../../../../components/EdtitBtn';
import AddBtn from '../../../../components/AddBtn';
import UpsertEquipment from './UpsertEquipment';
import EquipmentFilter from '../../../../components/EquipmentFilter';
import FilterBtn from '../../../../components/FilterBtn';

const Equipment: React.FC<any> = () => {
  const breadCrumbs = [{ title: Dict.BASICE_INFO }];

  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [list, setList] = useState([]);
  const [query, setQuery] = useState({
    size: 24,
    offset: 1,
    keyword: '',
    place: 'none',
    category: 'none',
    company: 'none',
    status: 0,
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
    await RemoveEquipment(id);
    await loadEquipment();
  };

  const onModalClose = async () => {
    setUpsert({ open: false, id: null, title: '' });
    await loadEquipment();
  };

  const loadEquipment = async () => {
    const { list, total } = await GetEquipmentList(query);
    setLoading(false);
    setList(list);
    setTotal(total);
  };

  useEffect(() => {
    loadEquipment();
  }, [query]);

  const columns = useMemo(
    () => [
      {
        title: 'مدل',
        dataIndex: 'model',
        key: 'model',
        render: (_: any, item: any) => <span>{item.model}</span>,
      },
      {
        title: 'نوع',
        dataIndex: 'category',
        key: 'category',
        render: (_: any, item: any) => <span>{item.category}</span>,
      },
      {
        title: 'شرکت سازنده',
        dataIndex: 'company',
        key: 'company',
        render: (_: any, item: any) => <span>{item.company}</span>,
      },
      {
        title: 'کد اموال',
        dataIndex: 'amval',
        key: 'amval',
        render: (_: any, item: any) => <span>{item.amval}</span>,
      },
      {
        title: 'کد فنی',
        dataIndex: 'fanni',
        key: 'fanni',
        render: (_: any, item: any) => <span>{item.fanni}</span>,
      },
      {
        title: '',
        dataIndex: 'occupied',
        key: 'occupied',
        render: (_: any, item: any) =>
          item.occupied && <Tag color="red">{'آفیش شده'}</Tag>,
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
      <UpsertEquipment onConfirm={onModalClose} {...upsert} width="750px" />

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
              <EquipmentFilter {...{ query, setQuery }}>
                <FilterBtn />
              </EquipmentFilter>
            </Global.HBEnd>
          </Global.HeaderBar>
          {/* <Styles.FilterWrpper>

            <Global.Spacer />
            <Global.FieldBlock>
              <HiddenColor>{'.'}</HiddenColor>
              <ResetBtn type="primary" onClick={resetFilter}>
                {'ریست فیلتر'}
              </ResetBtn>
            </Global.FieldBlock>
          </Styles.FilterWrpper> */}
        </ContentBody.Fixed>

        <ContentBody.Scrollable>
          <Styles.ListWrapper>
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
          </Styles.ListWrapper>
        </ContentBody.Scrollable>
      </ContentBody>
    </>
  );
};

const ResetBtn = styled(Button)``;

const HiddenColor = styled.div`
  color: whitesmoke;
`;
export default Equipment;
