import { useEffect, useMemo, useState } from 'react';
import Echart from './Echarts';
import { getOffihDeliveryByHours } from '../../service';
import styled from 'styled-components';
import * as Global from '../../global';
import { Select, Spin } from 'antd';
import { WidgetContainer, WidgetTitle } from './styles';
import * as echarts from 'echarts';
import { useDimension } from '../../hook/useDimension';

const OffishByHours: React.FC<any> = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [del, setDel] = useState([]);
  const [end, setEnd] = useState([]);
  const { dim } = useDimension();

  const fetchData = async () => {
    setLoading(true);
    const { delivery, end } = await getOffihDeliveryByHours();
    const _d = delivery.map(({ count, hour }: any) => ({
      hour,
      count: count > 100 ? count : 0,
    }));
    setDel(_d);

    const _e = end.map(({ count, hour }: any) => ({
      hour,
      count: count > 100 ? count : 0,
    }));
    setEnd(_e);
    setData(_d);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const option = useMemo(() => {
    const xAxisData = data?.map((x) => x?.hour);
    const seriesData = data?.map((x) => x?.count);

    const _option = {
      xAxis: {
        type: 'category',
        boundaryGap: false,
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
        axisLine: {
          symbol: 'arrow',
        },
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
          type: 'line',
          data: seriesData,
          smooth: true,
          symbol: 'none',
          sampling: 'lttb',
          lineStyle: {
            color: '#ff8f00',
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              {
                offset: 0,
                color: 'rgb(255, 158, 68)',
              },
              {
                offset: 1,
                color: 'rgb(255, 70, 131)',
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

          <Select
            defaultValue="del"
            onChange={(e) => {
              if (e === 'del') {
                setData(del);
              } else {
                setData(end);
              }
            }}>
            <Select.Option value="del">
              {'به تفکیک ساعت شروع آفیش'}
            </Select.Option>
            <Select.Option value="end">
              {'به تفکیک ساعت پایان آفیش'}
            </Select.Option>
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
export default OffishByHours;
