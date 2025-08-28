import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  printOffish,
  getOffishList,
  startOffihs,
  endOffihs,
  cancelOffish,
  getSingleOffish,
  deleteOffish,
} from '../../service';
import styled from 'styled-components';
import { ConfigProvider, Pagination, Segmented, Spin, Tag } from 'antd';
import * as Global from '../../global';
import ContentBody from '../../components/ContentBody';
import TeTable, {
  PaginationWrapper,
} from '../../components/wrappers/Table/TeTable';
import FilterBtn from '../../components/FilterBtn';
import AddBtn from '../../components/AddBtn';
import OffishFilter from './Filter';
import { OffishStatusType } from '../../model/offish.status';
import PreviewBtn from '../../components/Preview';
import EditBtn from '../../components/EdtitBtn';
import { useApiCallContext } from '../../contexts/ApiCallProvider';
import { Link } from 'react-router-dom';
import CloneBtn from '../../components/CloneBtn';
import CancelBtn from '../../components/CancelBtn';
import DeliverBtn from '../../components/DeliverBtn';
import ExitBtn from '../../components/ExitBtn';
import { IoListOutline, IoGridOutline } from 'react-icons/io5';
import { useSelector } from 'react-redux';
import { IStore } from '../../store/store';
import PDFMerger from 'pdf-merger-js/browser';
import { base64ToBlob } from '../../config/helper';
import Open from './Open';
import OpenBtn from '../../components/OpenBtn';
import AddEquipments from './AddEquipment';
import DeleteBtn from '../../components/DeleteBtn';
import ConfirmModal from '../../components/wrappers/Modal/ConfirmModal';

export interface IOffishQuery {
  size: number;
  offset: number;
  keyword: string;
  status: number[];
  from: any;
  to: any;
  producers: string[];
  deliveries: string[];
  receiptors: string[];
  companies: string[];
  categories: string[];
  programs: string[];
  crew: string[];
  equipments: string[];
}

const Home: React.FC<any> = (props) => {
  const [view, setView] = useState<'list' | 'grid'>('list');
  const { ipcRenderer } = useApiCallContext();
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [list, setList] = useState([]);
  const { app, auth } = useSelector((s: IStore) => s);
  const [modalInfo, setModalInfo] = useState({
    show: false,
    offishId: null,
  });
  const [query, setQuery] = useState<IOffishQuery>({
    size: 36,
    offset: 1,
    keyword: '',
    status: [1, 2, 3],
    from: null,
    to: null,
    producers: [],
    deliveries: [],
    receiptors: [],
    companies: [],
    categories: [],
    programs: [],
    crew: [],
    equipments: [],
  });

  const runAction = async (id: string, key: string) => {
    const recieptor = auth?.user?.id;
    const deliverer = auth?.user?.id;

    switch (key) {
      case 'end':
        await endOffihs({ id, recieptor });
        break;
      case 'start':
        await startOffihs({ id, deliverer });
        break;
      case 'cancel':
        await cancelOffish({ id, revokerId: auth?.user?.id });
        break;
      case 'delete':
        await deleteOffish(id);
        break;
    }
    fetchData();
  };

  const fetchData = async () => {
    setLoading(true);
    const offishes = await getOffishList(query);
    setList(
      offishes?.list?.map((x: any) => ({
        ...x,
        equipments: x?.equipments?.sort((e1: any, e2: any) => {
          const c1 = new Date(e1?.createdAt);
          const c2 = new Date(e2?.createdAt);

          return c2 > c1 ? -1 : 1;
        }),
      })) || []
    );
    setTotal(offishes?.total || 0);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [query]);

  const preview = async (id: string) => {
    const { delivery, ...offish } = await getSingleOffish(id);

    const files = [];
    const merger = new PDFMerger();
    const equipments = offish.equipments.map((e: any, index: number) => ({
      ...e,
      index: index + 1,
    }));

    let _equipments = equipments.reduce(
      (acc: any[], _: any, i: number) =>
        i % 20 ? acc : [...acc, equipments.slice(i, i + 20)],
      []
    );

    for (const eq of _equipments) {
      const url: any = await printOffish(eq, delivery, offish, app);
      const file = base64ToBlob(url);
      files.push(file);
    }

    for (const file of files) {
      await merger.add(file);
    }

    const merged = await merger.saveAsBlob();
    const url = URL.createObjectURL(merged);

    ipcRenderer.sendMessage('print-offish', url);
  };

  const handleOpenModal = (id: string) => {
    setModalInfo({ offishId: id, show: true });
  };

  const handleCloseModal = useCallback(() => {
    setModalInfo({ offishId: null, show: false });
    fetchData();
  }, []);

  const columns = useMemo(
    () => [
      {
        title: 'شماره آفیش',
        dataIndex: 'uniqueNumber',
        key: 'uniqueNumber',
        render: (_: any, item: any) => <span>{item.uniqueNumber}</span>,
      },
      {
        title: 'برنامه',
        dataIndex: 'program',
        key: 'program',
        render: (_: any, item: any) => <span>{item.program?.name}</span>,
      },
      {
        title: 'تهیه کننده',
        dataIndex: 'producer',
        key: 'producer',
        render: (_: any, item: any) => <span>{item.producer?.fullName}</span>,
      },
      {
        title: 'تجهیزات',
        dataIndex: 'delivery',
        key: 'delivery',
        render: (_: any, item: any) => <span>{item?.delivery?.fullName}</span>,
      },
      {
        title: 'تاریخ پایان',
        dataIndex: 'toDate',
        key: 'toDate',
        render: (_: any, item: any) => <span>{item?._toDate}</span>,
      },
      {
        title: 'وضعیت',
        dataIndex: 'state',
        key: 'state',
        render: (_: any, item: any) => (
          <ColoredValue
            color={
              OffishStatusType.find((o: any) => o.code === item.status)?.color
            }>
            {OffishStatusType.find((o: any) => o.code === item.status)?.title}
          </ColoredValue>
        ),
      },
      {
        render: (_: any, item: any) => (
          <ActionBar>
            {item.status === 1 && (
              <ExitBtn onClick={() => runAction(item.id, 'start')} />
            )}

            {item.status === 1 && (
              <CancelBtn onClick={() => runAction(item.id, 'cancel')} />
            )}

            {item.status === 2 && (
              <DeliverBtn onClick={() => runAction(item.id, 'end')} />
            )}

            {item.status === 3 && (
              <Link to={`/panel/offish/${item.id}/${true}`}>
                <CloneBtn />
              </Link>
            )}

            {item.status === 1 && (
              <Link to={`/panel/offish/${item.id}`}>
                <EditBtn />
              </Link>
            )}

            {item.status === 2 && (
              <PreviewBtn onClick={() => preview(item.id)} />
            )}

            <Open content={item} onAdd={handleOpenModal}>
              <OpenBtn />
            </Open>

            {auth?.user?.isAdmin && (
              <ConfirmModal onConfirm={() => runAction(item.id, 'delete')}>
                <DeleteBtn />
              </ConfirmModal>
            )}
          </ActionBar>
        ),
      },
    ],
    [list]
  );

  const List = useMemo(() => {
    return list.map((x) => {
      return (
        <Card
          key={x.id}
          color={OffishStatusType.find((o: any) => o.code === x.status)?.tint}>
          <ItemWrapper>
            <Item>
              <Label>عنوان برنامه:</Label>
              <Value>{x?.program?.name}</Value>
            </Item>

            <Item>
              <Label>شماره آفیش:</Label>
              <OffishNumber>{x?.uniqueNumber}</OffishNumber>
            </Item>
          </ItemWrapper>

          <ItemWrapper>
            <Item>
              <Label>تهیه‌کننده</Label>
              <Value>{x?.producer?.fullName}</Value>
            </Item>

            <Item>
              <Label> تجهیزات:</Label>
              <TechEquipSupervisor>{x?.delivery?.fullName}</TechEquipSupervisor>
            </Item>
          </ItemWrapper>

          <Item>
            <Label>{'عوامل برنامه:'} </Label>
            <MultiItem>
              {x.crew
                .reduce((acc: any[], curr: any) => {
                  return acc.find((a) => a?.user?.id === curr?.user?.id)
                    ? acc
                    : [...acc, curr];
                }, [])
                .map((c: any) => {
                  return <Value key={c.id}>{c?.user?.fullName}</Value>;
                })}
            </MultiItem>
          </Item>

          <ItemWrapper>
            <Item>
              <Label>{'تاریخ شروع: '}</Label>
              <FromDate>{x?._fromDate}</FromDate>
            </Item>

            <Item>
              <Label>{'تاریخ پایان: '}</Label>
              <ToDate>{x?._toDate}</ToDate>
            </Item>
          </ItemWrapper>

          <ActionBar>
            <Item>
              <Label>{'وضعیت:'}</Label>
              <ToDate>
                <ColoredValue
                  color={
                    OffishStatusType.find((o: any) => o.code === x.status)
                      ?.color
                  }>
                  {
                    OffishStatusType.find((o: any) => o.code === x.status)
                      ?.title
                  }
                </ColoredValue>
              </ToDate>
            </Item>
            <Global.Spacer />

            {x.status === 1 && (
              <ExitBtn onClick={() => runAction(x.id, 'start')} />
            )}

            {x.status === 1 && (
              <CancelBtn onClick={() => runAction(x.id, 'cancel')} />
            )}

            {x.status === 2 && (
              <DeliverBtn onClick={() => runAction(x.id, 'end')} />
            )}

            {x.status === 3 && (
              <Link to={`/panel/offish/${x.id}/${true}`}>
                <CloneBtn />
              </Link>
            )}

            {x.status === 1 && (
              <Link to={`/panel/offish/${x.id}`}>
                <EditBtn />
              </Link>
            )}

            {x.status === 2 && <PreviewBtn onClick={() => preview(x.id)} />}

            <Open content={x} onAdd={handleOpenModal}>
              <OpenBtn />
            </Open>

            {auth?.user?.isAdmin && (
              <ConfirmModal onConfirm={() => runAction(x.id, 'delete')}>
                <DeleteBtn />
              </ConfirmModal>
            )}
          </ActionBar>
        </Card>
      );
    });
  }, [list]);

  const addEquipment = useMemo(
    () => <AddEquipments {...modalInfo} onClose={handleCloseModal} />,
    [modalInfo]
  );

  return (
    <ContentBody>
      <ContentBody.Fixed>
        {addEquipment}
        <Global.HeaderBar>
          <Global.HBStart>
            <ConfigProvider direction="rtl">
              <Segmented
                onChange={(value: 'list' | 'grid') => setView(value)}
                dir="ltr"
                options={[
                  {
                    value: 'list',
                    icon: (
                      <SegmentedIconWrapper>
                        <IoListOutline size={18} />
                      </SegmentedIconWrapper>
                    ),
                  },
                  {
                    value: 'grid',
                    icon: (
                      <SegmentedIconWrapper>
                        <IoGridOutline size={18} />
                      </SegmentedIconWrapper>
                    ),
                  },
                ]}
              />
            </ConfigProvider>
          </Global.HBStart>

          <Global.HBCenter>
            {total > query.size && (
              <PaginationWrapper>
                <Pagination
                  total={total}
                  current={query.offset}
                  pageSize={query.size}
                  onChange={(offset) => setQuery({ ...query, offset })}
                  showSizeChanger={false}
                />
              </PaginationWrapper>
            )}
          </Global.HBCenter>

          <Global.HBEnd>
            <CustomLink to="/panel/offish/new">
              <AddBtn>{'ثبت آفیش جدید'}</AddBtn>
            </CustomLink>

            <OffishFilter {...{ query, setQuery }}>
              <FilterBtn />
            </OffishFilter>
          </Global.HBEnd>
        </Global.HeaderBar>
      </ContentBody.Fixed>

      <ContentBody.Scrollable>
        <Spin spinning={loading}>
          {list.length !== 0 ? (
            <>
              {view === 'grid' ? (
                <Grid>{List}</Grid>
              ) : (
                <TeTable dataSource={list} columns={columns} />
              )}
            </>
          ) : (
            <NoResualt>NO RESULT</NoResualt>
          )}
        </Spin>
      </ContentBody.Scrollable>
    </ContentBody>
  );
};
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding: 0.75rem;

  @media screen and (max-width: 800px) {
    grid-template-columns: 1fr;
  }

  @media screen and (max-width: 1300px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const NoResualt = styled.div`
  ${Global.FLEX_CCC};
  height: calc(100vh - 10rem);
  padding: 0.75rem;
`;

const Card = styled.div<any>`
  border: 1px solid var(--input-bg-color);
  transition: all 0.25s linear;
  padding: 1.25rem;
  height: fit-content;
  // background-color: ${({ color }) => color};

  button {
    opacity: 0 !important;
    transition: all 0.25s linear;
  }

  &:hover {
    /* border: 1px solid var(--border-tint-color); */
    /* background-color: var(--full-color); */

    button {
      opacity: 1 !important;
    }
  }
`;

const Label = styled.div`
  font-size: 0.75rem;
  ${Global.FLEX_RCE};
  color: var(--text-color);
`;

const Value = styled.div`
  font-size: 0.75rem;
  font-weight: 600;
  ${Global.FLEX_RCS};
  color: var(--text-color);
  position: relative;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const ColoredValue = styled(Value)`
  color: ${({ color }) => color};
`;

const OffishNumber = styled(Value)`
  width: 6.5rem;
`;

const TechEquipSupervisor = styled(Value)`
  width: 7.5rem;
`;

const ToDate = styled(Value)`
  direction: ltr;
  width: 7rem;
  font-size: 0.8rem;
  ${Global.FLEX_RCE};
`;

const FromDate = styled(Value)`
  direction: ltr;
  width: 7rem;
  font-size: 0.8rem;
  ${Global.FLEX_RCE};
`;

const Item = styled.div`
  ${Global.FLEX_RCS};
  gap: 0.24rem;
  height: 1.25rem;
`;

const MultiItem = styled.div`
  ${Global.FLEX_RCS};
  gap: 0.24rem;
  height: 2.5rem;

  ${Value}::after {
    content: '،';
    left: 0;
  }

  ${Value}:last-child::after {
    content: '' !important;
    left: 0;
  }
`;

const ItemWrapper = styled.div`
  ${Global.FLEX_RCB};
  gap: 0.24rem;
`;

const ActionBar = styled(Global.ActionBar)`
  padding: 0;
`;

const CustomLink = styled(Link)`
  text-decoration: none !important;
`;

const SegmentedIconWrapper = styled.div`
  ${Global.FLEX_CCC};
  height: 1.75rem;
  width: 1.75rem;
`;

export default Home;
