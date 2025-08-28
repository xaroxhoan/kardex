import React, { useEffect, useMemo, useState } from 'react';
import Card from './items/Card';
import styled from 'styled-components';
import * as Global from '../../global';
import { Dict } from '../../contants';
import ContentBody from '../../components/ContentBody';
import { getTableCount, getOffishReports } from '../../service';
import OffishByDays from '../../components/Widgets/OffishByDays';
import OffishByHours from '../../components/Widgets/OffishByHours';
import OnGoingOffishes from '../../components/Widgets/OngoingOffishes';
import { Link } from 'react-router-dom';
import { Spin } from 'antd';
import { useDimension } from '../../hook/useDimension';

const Dashboard: React.FC<any> = () => {
  const [loading, setLoading] = useState(true);
  const [tables, setTables] = useState<any>({});
  const [show, setShow] = useState<'hide' | 'show'>('show');
  const { dim } = useDimension();

  const fetchTableCounts = async () => {
    setLoading(true);
    const _tables = await getTableCount();
    setTables(_tables);
    setLoading(false);
  };

  useEffect(() => {
    fetchTableCounts();
  }, []);

  const handleScroll = ({ currentScroll, pageDown }: any) => {
    if (pageDown && currentScroll > 50) {
      setShow('hide');
    }

    if (!pageDown) {
      setShow('show');
    }
  };

  const Widgets = useMemo(
    () => (
      <WidgetsContainer>
        <OffishByDays />

        <OffishByHours />

        <FullWidth>
          <OnGoingOffishes onOffishDeliver={fetchTableCounts} />
        </FullWidth>
      </WidgetsContainer>
    ),
    [dim]
  );

  return (
    <ContentBody onScrollEv={handleScroll}>
      <ContentBody.Scrollable>
        <div className=""></div>

        {Widgets}

        <AddBtn to="/panel/offish/new" show={show}>
          {/* <HiOutlineClipboard size={18} /> */}
          {'ثبت آفیش جدید'}
        </AddBtn>
      </ContentBody.Scrollable>

      <ContentBody.Fixed>
        <Container>
          <Spin spinning={loading}>
            <CardContainer>
              <Card
                color="#43a047"
                title={Dict.TOTAL_OFFISH}
                number={tables?.totalOffish || 0}
              />

              <Card
                color="#ff1744"
                title={Dict.ACTIVE_OFFISH}
                number={tables?.ongoingOffish || 0}
              />

              <Card
                color="#f9a825"
                title={Dict.ACTIVE_EQUIPTMENT}
                number={tables?.ongoingEq || 0}
              />

              <Card
                color="#9c27b0"
                title={Dict.TOTAL_EQUIPMENT}
                number={tables?.totalEq || 0}
              />
            </CardContainer>
          </Spin>
        </Container>
      </ContentBody.Fixed>
    </ContentBody>
  );
};

const Container = styled.div``;

const CardContainer = styled.div`
  ${Global.FLEX_RCB};
  gap: 1rem;
`;

const WidgetsContainer = styled.div`
  display: grid;
  gap: 1rem;
  grid-template-columns: 1fr 1fr;
  padding: 2rem 1rem;
`;

const FullWidth = styled.div`
  grid-column: span 2/3;
  width: 100%;
`;

const AddBtn = styled(Link)<any>`
  position: fixed;
  right: 1rem;
  bottom: ${({ show }) => (show === 'show' ? '1.75rem' : '-20rem')};
  height: 3rem;
  ${Global.FLEX_RCC};
  gap: 0.25rem;
  border: 2px solid #ff4081;
  border-radius: 1.5rem;
  padding: 0 1rem;
  color: white;
  cursor: pointer;
  background: rgb(255, 64, 129);
  background: linear-gradient(
    313deg,
    rgba(255, 64, 129, 1) 33%,
    rgba(213, 0, 249, 1) 100%
  );
  text-decoration: none;
  font-size: 0.85rem;
  transition: all 0.25s ease-in-out;
`;
export default Dashboard;
