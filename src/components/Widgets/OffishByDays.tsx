import { useEffect, useMemo, useState } from 'react';
import Echart from './Echarts';
import { getOffishReports } from '../../service';
import styled from 'styled-components';
import * as Global from '../../global';
import { Select, Spin } from 'antd';
import { WidgetContainer, WidgetTitle } from './styles';
import * as echarts from 'echarts';
import { useDimension } from '../../hook/useDimension';
import useModal from 'antd/es/modal/useModal';

const OffishByDays: React.FC<any> = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [day, setDay] = useState(7);
  const { dim } = useDimension();

  const fetchData = async () => {
    setLoading(true);
    const reports = await getOffishReports(day);
    setData(reports.reverse());
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [day]);

  const option = useMemo(() => {
    const xAxisData = data?.map((x) => x?.date);
    const seriesData = data?.map((x) => x?.count);

    const _option = {
      xAxis: {
        type: 'category',
        axisLabel: {
          interval: 0,
          rotate: 45,
          fontStyle: 'bold',
          fontFamily: 'IRANSans',
          fontSize: '8.5',
        },
        data: xAxisData,
      },
      yAxis: {
        axisLabel: {
          interval: 0,
          fontStyle: 'bold',
          fontFamily: 'IRANSans',
          fontSize: '8.5',
        },
        splitLine: {
          lineStyle: {
            type: 'dashed',
          },
        },
      },
      series: [
        {
          type: 'bar',
          data: seriesData,
          showBackground: true,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgba(0,230,118, 0.5)',
              },
              {
                offset: 1,
                color: 'rgba(0,230,118, 1)',
              },
            ]),
          },
        },
      ],
    };

    return _option;
  }, [data]);

  const view = useMemo(
    () => (
      <WidgetContainer>
        <Header>
          <WidgetTitle>{'آفیش به تفکیک روز'}</WidgetTitle>
          <Select value={day} onChange={(e) => setDay(e)}>
            <Select.Option value={7}>{'7 روز پیش'}</Select.Option>
            <Select.Option value={10}>{'10 روز پیش'}</Select.Option>
            <Select.Option value={15}>{'15 روز پیش'}</Select.Option>
          </Select>
        </Header>

        <Spin spinning={loading}>
          <Echart option={option} />
        </Spin>
      </WidgetContainer>
    ),
    [dim, option]
  );

  return view;
};
const Header = styled.div`
  ${Global.FLEX_RCB}
`;
export default OffishByDays;
