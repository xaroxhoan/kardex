import { Divider, Drawer, Table, Tabs } from 'antd';
import React, { useMemo, useState } from 'react';
import styled from 'styled-components';
import * as Global from '../../global';
import TeTable from '../../components/wrappers/Table/TeTable';
import { OffishStatusType } from '../../model/offish.status';
import { IoPersonOutline } from 'react-icons/io5';
import { Button as AntBtn } from 'antd';

const Open: React.FC<any> = ({ children, content, onAdd, ...props }) => {
  const [state, setState] = useState(false);

  const open = () => setState(true);

  const Button = useMemo(() => {
    console.log({ content });
    return React.cloneElement(children, {
      onClick: open,
    });
  }, [content]);

  const handleAdd = () => {
    onAdd && onAdd(content?.id);
    setState(false);
  };

  const items: any[] = useMemo(() => {
    const eqCol = [
      {
        title: 'کد فنی',
        dataIndex: 'fanni',
        key: 'fanni',
        render: (_: any, x: any) => <span>{x.fanni}</span>,
      },
      {
        title: 'اموال',
        dataIndex: 'amval',
        key: 'amval',
        render: (_: any, x: any) => <span>{x.amval}</span>,
      },
      {
        title: 'مدل',
        dataIndex: 'model',
        key: 'model',
        render: (_: any, x: any) => <span>{x.model}</span>,
      },
      {
        title: 'َشرکت سازنده',
        dataIndex: 'company',
        key: 'company',
        render: (_: any, x: any) => <span>{x?.company?.name}</span>,
      },
      {
        title: 'تعداد',
        dataIndex: 'count',
        key: 'count',
        render: (_: any, x: any) => <span>{x.count}</span>,
      },
    ];

    return [
      {
        key: '1',
        label: 'اطلاعات آفیش',
        children: (
          <ContentContainer>
            <MainContentContainer>
              <div className="header">اطلاعات کلی</div>

              <InfoItem label="شماره آفیش" value={content?.uniqueNumber} />

              <InfoItem label="عنوان برنامه" value={content?.program?.name} />

              <InfoItem
                label="تهیه کننده"
                value={content?.producer?.fullName}
              />
              {content?.unit?.name && (
                <InfoItem label="واحد" value={content?.unit?.name} />
              )}

              <InfoItem label="تاریخ شروع" value={content?._fromDate} />

              <InfoItem label="تاریخ پایان" value={content?._toDate} />

              <InfoItem
                label="وضعیت"
                value={
                  <ColoredValue
                    color={
                      OffishStatusType.find(
                        (o: any) => o.code === content?.status
                      )?.color
                    }>
                    {
                      OffishStatusType.find(
                        (o: any) => o.code === content?.status
                      )?.title
                    }
                  </ColoredValue>
                }
              />

              <div className="header">پرسنل تحویل گیرنده تجهیزات</div>
              {content?.crew?.map((x: any, i: number) => {
                return (
                  <InfoItem
                    label={x?.role?.name || x?.user?.role?.name}
                    value={x?.user?.fullName}
                    key={i}
                  />
                );
              })}
              <div className="header">پرسنل واحد فنی</div>
              <InfoItem label="مدیرفنی" value={content?.manager?.fullName} />
              {content?._creation && (
                <InfoItem
                  backgroundColor="#e3f2fd"
                  borderColor="#b3e5fc"
                  label="ایجاد"
                  value={
                    <TechTimeLine>
                      <div>{content?._creation?.creator?.fullName}</div>
                      <div>{content?._creation?.date}</div>
                    </TechTimeLine>
                  }
                />
              )}
              {content?._delivery && (
                <InfoItem
                  backgroundColor="#e8f5e9"
                  borderColor="#c8e6c9"
                  label="تحویل دهنده"
                  value={
                    <TechTimeLine>
                      <div>{content?._delivery?.delivery?.fullName}</div>
                      <div>{content?._delivery?.date}</div>
                    </TechTimeLine>
                  }
                />
              )}
              {content?._recieption && (
                <InfoItem
                  backgroundColor="#f3e5f5"
                  borderColor="#e1bee7"
                  label="تحویل گیرنده"
                  value={
                    <TechTimeLine>
                      <div>{content?._recieption?.receiptor?.fullName}</div>
                      <div>{content?._recieption?.date}</div>
                    </TechTimeLine>
                  }
                />
              )}
              {content?._revocation && (
                <InfoItem
                  backgroundColor="#ffebee"
                  borderColor="#ffcdd2"
                  label="لغو"
                  value={
                    <TechTimeLine>
                      <div>{content?._revocation?.revoker?.fullName}</div>
                      <div>{content?._revocation?.date}</div>
                    </TechTimeLine>
                  }
                />
              )}

              {content?.descriptions?.length !== 0 && (
                <div className="header">توضیحات</div>
              )}

              {content?.descriptions.map((x: any, index: number) => (
                <Description
                  key={index}
                  backgroundColor="#eeeeee"
                  borderColor="#e0e0e0">
                  <div className="title-container">
                    <IoPersonOutline size={16} />
                    <div className="user">{x?.descriptor?.fullName}</div>
                    <Global.Spacer />
                    <div className="date">{x?.date || ''}</div>
                  </div>

                  <div
                    className="content"
                    dangerouslySetInnerHTML={{
                      __html: x?.content?.replace(/,/, ''),
                    }}
                  />
                </Description>
              ))}
            </MainContentContainer>
          </ContentContainer>
        ),
      },
      {
        key: '2',
        label: 'تجهیزات',
        children: (
          <ContentContainer>
            <TeTable dataSource={content.equipments} columns={eqCol} />
          </ContentContainer>
        ),
      },
    ];
  }, [content?.id]);

  return (
    <>
      {Button}
      <Container
        open={state}
        placement="left"
        onClose={() => setState(false)}
        extra={
          content.status === 2 && (
            <AntBtn type="primary" onClick={handleAdd}>
              {'اصلاحیه'}
            </AntBtn>
          )
        }
        width={550}>
        <Tabs items={items}></Tabs>
      </Container>
    </>
  );
};

const InfoItem: React.FC<any> = ({
  label,
  value,
  backgroundColor = '#eeeeee',
  borderColor = '#e0e0e0',
  double = false,
}) => {
  return (
    <ItemContainer {...{ backgroundColor, borderColor, double }}>
      <div className="label">{label}</div>
      <div className="value">{value}</div>
    </ItemContainer>
  );
};

const Container = styled(Drawer)`
  .ant-drawer-body {
    padding: 0 !important;
  }

  .ant-tabs-tab {
    padding: 0 0.75rem !important;
    height: 2.25rem;
    ${Global.FLEX_CCC};
  }
`;

const ContentContainer = styled.div`
  height: calc(100vh - 10rem);
  padding: 0;
  overflow: auto;

  &::-webkit-scrollbar {
    width: 0.625rem;
  }

  &::-webkit-scrollbar-track {
    background: var(--bkg-color);
  }

  &::-webkit-scrollbar-thumb {
    background-color: #ddd;
    border-radius: 0 1rem 1rem 0;
    cursor: pointer;
  }
`;

const MainContentContainer = styled.div`
  height: calc(100vh - 10rem);
  padding: 0 0.75rem;
  overflow: auto;

  .header {
    margin: 0.5rem 0 0.25rem 0;
    font-weight: 600;
  }

  &::-webkit-scrollbar {
    width: 0.625rem;
  }

  &::-webkit-scrollbar-track {
    background: var(--bkg-color);
  }

  &::-webkit-scrollbar-thumb {
    background-color: #ddd;
    border-radius: 0 1rem 1rem 0;
    cursor: pointer;
  }
`;

const ColoredValue = styled.div<any>`
  color: ${({ color }) => color};
`;

const ItemContainer = styled.div<any>`
  width: 100%;
  height: ${({ double }) => (double ? '4.5rem' : '2.25rem')};
  background-color: ${({ backgroundColor }) => backgroundColor};
  border: ${({ borderColor }) => borderColor} 2px solid;
  border-radius: 0.5rem;
  margin-bottom: 0.5rem;
  ${Global.FLEX_RCS};
  gap: 0.5rem;
  padding: 0 0.5rem;
  font-size: 0.8rem;

  .value {
    font-weight: 600;
    flex: 1;
  }

  .label {
    ${({ double }) => (!double ? Global.FLEX_CCC : Global.FLEX_RSC)};
    position: relative;
    padding-left: 0.5rem;
    ${({ double }) => double && 'padding-top: 0.5rem'};
    width: 6rem;
    height: ${({ double }) => (double ? '4.5rem' : '2.25rem')};

    &::after {
      content: '';
      display: inline-block;
      background-color: ${({ borderColor }) => borderColor};
      position: absolute;
      height: ${({ double }) => (double ? '4.5rem' : '2.25rem')};
      top: 0;
      left: 0;
      width: 2px;
    }
  }
`;

const TechTimeLine = styled.div`
  ${Global.FLEX_RCB};
  width: 100%;
`;

const Description = styled.div<any>`
  width: 100%;
  background-color: ${({ backgroundColor }) => backgroundColor};
  border: ${({ borderColor }) => borderColor} 2px solid;
  border-radius: 0.5rem;
  margin-bottom: 0.5rem;
  font-size: 0.8rem;
  min-height: 4rem;

  .title-container {
    ${Global.FLEX_RCB};
    gap: 0.5rem;
    position: relative;
    height: 2rem;
    padding: 0 0.5rem;
    font-weight: 600;

    &:after {
      content: '';
      display: inline-block;
      background-color: ${({ borderColor }) => borderColor};
      position: absolute;
      height: ${({ double }) => (double ? '4.5rem' : '2.25rem')};
      left: 0;
      bottom: 0;
      right: 0;
      width: 100%;
      height: 2px;
    }
  }

  .content {
    padding: 0.5rem;
    font-size: 0.75rem;
    text-align: justify;

    p {
      font-size: 0.75rem;
      text-align: justify;
    }

    .equipments {
      padding: 0.5rem;
      border-radius: 0.5rem;
      background-color: #dedede;
      padding-right: 1.5rem;
    }

    ul.list {
      list-style-type: circle;
    }

    p.message {
      margin-bottom: 0.25rem;
    }

    li.item {
      ${Global.FLEX_RCS};
      gap: 0.25rem;

      .amval {
        font-weight: 600;
      }
    }

    .user-content {
      margin-bottom: 0.5rem;
    }

    table,
    thead,
    tbody,
    tr {
      width: 100%;
    }

    thead {
      background-color: #9e9e9e;
    }

    th,
    td {
      text-align: center;
    }

    table,
    th,
    td {
      border: 1px solid #454545;
      border-collapse: collapse;
    }

    table {
      border-radius: 0.25rem;
      font-family: IRANSans;
    }
  }

  .user {
  }

  .date {
  }
`;
export default Open;
