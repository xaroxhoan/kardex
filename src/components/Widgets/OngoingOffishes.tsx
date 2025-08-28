import { useEffect, useMemo, useState } from 'react';
import {
  endOffihs,
  startOffihs,
  cancelOffish,
  printOffish,
  getSingleOffish,
  getOffishListMinimal,
} from '../../service';
import styled from 'styled-components';
import * as Global from '../../global';
import ConfirmModal from '../../components/wrappers/Modal/ConfirmModal';
import { useApiCallContext } from '../../contexts/ApiCallProvider';
import { useSelector } from 'react-redux';
import { IStore } from '../../store/store';
import PDFMerger from 'pdf-merger-js/browser';
import { base64ToBlob } from '../../config/helper';
import { Spin } from 'antd';

const OnGoingOffishes: React.FC<any> = ({ onOffishDeliver }) => {
  const [loading, setLoading] = useState(true);
  const [list, setList] = useState([]);
  const { ipcRenderer } = useApiCallContext();
  const { app, auth } = useSelector((s: IStore) => s);

  const fetchData = async () => {
    setLoading(true);
    const offishes = await getOffishListMinimal();
    setList(offishes?.list || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deliver = async (id: string) => {
    const recieptor = auth?.user?.id;
    console.log({ recieptor });
    await endOffihs({ id, recieptor });
    await fetchData();

    onOffishDeliver && onOffishDeliver();
  };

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

  const exit = async (id: string) => {
    const deliverer = auth?.user?.id;
    console.log({ deliverer });
    await startOffihs({ id, deliverer });
    await fetchData();

    onOffishDeliver && onOffishDeliver();
  };

  const cancel = async (id: string) => {
    await cancelOffish({ id, revokerId: auth?.user?.id });
    await fetchData();

    onOffishDeliver && onOffishDeliver();
  };

  const SavedoffishCard = useMemo(
    () =>
      list
        .filter((x) => x.status === 1)
        .map((x) => (
          <Card key={x.uniqueNumber}>
            <InfoContainer>
              <ItemContainer>
                <Item>
                  <div className="label">شماره:</div>
                  <div className="value">{x.uniqueNumber}</div>
                </Item>

                <Item>
                  <div className="label">تاریخ پایان:</div>
                  <div className="value">{x._toDate}</div>
                </Item>
              </ItemContainer>

              <Item>
                <div className="label">{'عوامل برنامه:'} </div>
                <div className="multi-item">
                  {x.crew
                    .reduce((acc: any[], curr: any) => {
                      return acc.find((a) => a?.user?.id === curr?.user?.id)
                        ? acc
                        : [...acc, curr];
                    }, [])
                    .map((c: any) => {
                      return (
                        <div className="value" key={c.id}>
                          {c?.user?.fullName}
                        </div>
                      );
                    })}
                </div>
              </Item>
            </InfoContainer>
            <ActionBar>
              <ConfirmModal
                title="لغو آفیش"
                message="مطمئنی میخوای آفیش را لغو کنی؟"
                onConfirm={() => cancel(x.id)}>
                <CancelBtn>{'لغو آفیش'}</CancelBtn>
              </ConfirmModal>

              <ExitBtn onClick={() => exit(x.id)}>{'ثبت خروج'}</ExitBtn>
            </ActionBar>
          </Card>
        )),
    [list]
  );

  const offishCard = useMemo(
    () =>
      list
        .filter((x) => x.status === 2)
        .map((x) => (
          <Card key={x.uniqueNumber}>
            <InfoContainer>
              <ItemContainer>
                <Item>
                  <div className="label">شماره:</div>
                  <div className="value">{x.uniqueNumber}</div>
                </Item>

                <Item>
                  <div className="label">تاریخ پایان:</div>
                  <div className="value">{x._toDate}</div>
                </Item>
              </ItemContainer>

              <Item>
                <div className="label">{'عوامل برنامه:'} </div>
                <div className="multi-item">
                  {x.crew
                    .reduce((acc: any[], curr: any) => {
                      return acc.find((a) => a?.user?.id === curr?.user?.id)
                        ? acc
                        : [...acc, curr];
                    }, [])
                    .map((c: any) => {
                      return (
                        <div className="value" key={c.id}>
                          {c?.user?.fullName}
                        </div>
                      );
                    })}
                </div>
              </Item>
            </InfoContainer>
            <ActionBar>
              <PrintBtn onClick={() => preview(x.id)}>{'پرینت'}</PrintBtn>

              <ConfirmModal
                title="تحویل آفیش"
                message="برای ثبت پایان آفیش اطمینان دارید؟"
                onConfirm={() => deliver(x.id)}>
                <DeliverBtn>{'تحویل (پایان آفیش)'}</DeliverBtn>
              </ConfirmModal>
            </ActionBar>
          </Card>
        )),
    [list]
  );

  return (
    <Spin spinning={loading}>
      <Section>
        {list?.filter((x) => x.status === 1).length !== 0 && (
          <SubSection>
            <Title>{'آفیش های ذخیره شده'}</Title>

            <Container>{SavedoffishCard}</Container>
          </SubSection>
        )}

        {list?.filter((x) => x.status === 2).length !== 0 && (
          <SubSection>
            <Title>{'آفیش‌های در حال انجام'}</Title>

            <Container>{offishCard}</Container>
          </SubSection>
        )}
      </Section>
    </Spin>
  );
};

const Section = styled.div`
  margin: 1rem 0;
`;

const SubSection = styled.div`
  padding: 0.5rem 0;
`;

const Title = styled.div`
  ${Global.FLEX_RCS};
  height: 2rem;
  font-weight: 600;
  color: var(--text-color-tint);
`;

const Container = styled.div`
  display: grid;
  gap: 0.5rem;
  grid-template-columns: repeat(3, 1fr);

  .item {
    ${Global.FLEX_RCB};
    height: 2.5rem;
    padding: 0 0.5rem;
    gap: 0.25rem;
    font-size: 0.75rem;
    background-color: #f5f5f5;
    border: 2px solid #eee;
    border-radius: 0.25rem;

    .index {
      ${Global.FLEX_CCC};
      height: 1.5rem;
      line-height: 1.5rem;
      width: 1.5rem;
      border-radius: 100%;
      background-color: var(--input-border-color);
    }

    .spacer {
      flex: 1;
    }

    .code-fanni {
      font-weight: 600;
      font-family: IRANSans;
    }

    .icon {
      height: 2rem;
      aspect-ratio: 1;
      ${Global.FLEX_CCC}
      color: var(--text-color-tint);
    }
  }

  @media screen and (max-width: 1366px) {
    grid-template-columns: 1fr 1fr;
  }
`;

const Card = styled.div`
  background-color: #f5f5f5;
  border-radius: 0.5rem;
  min-height: 5rem;
  border: 2px solid #eee;
`;

const ItemContainer = styled.div`
  ${Global.FLEX_RCB};
`;

const Item = styled.div`
  ${Global.FLEX_RCS};
  gap: 0.25rem;
  font-size: 0.8rem;

  .label {
    font-weight: 600;
  }

  .value {
    font-family: IRANSans;
    font-size: 0.8rem;
  }

  .multi-item {
    ${Global.FLEX_RCS};
    gap: 0.24rem;

    .value::after {
      content: '،';
      left: 0;
      font-family: yekan;
    }

    .value:last-child::after {
      content: '' !important;
      left: 0;
    }
  }
`;

const InfoContainer = styled.div`
  height: 3rem;
  border-bottom: 1px solid #eee;
  padding: 0.5rem;
`;

const ActionBar = styled(Global.ActionBar)`
  height: 2rem;
  padding: 0 0.5rem;
  gap: 1rem;
`;

const DeliverBtn = styled.button`
  ${Global.FLEX_RCC};
  font-size: 0.85rem;
  border: none;
  background-color: transparent;
  color: var(--primary-color);
  cursor: pointer;
  transition: font-weight 0.25s linear;
  font-weight: 400;
`;

const PrintBtn = styled(DeliverBtn)`
  color: var(--accent-color);
`;

const ExitBtn = styled(DeliverBtn)`
  color: var(--success-color);
`;

const CancelBtn = styled(DeliverBtn)`
  color: var(--danger-color);
`;
export default OnGoingOffishes;
