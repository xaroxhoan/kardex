import styled from 'styled-components';
import { ConfigProvider, Pagination, Table } from 'antd';
import React, { useMemo, useState } from 'react';
import fa_IR from 'antd/lib/locale/fa_IR';
import { IoFileTrayFullOutline } from 'react-icons/io5';
import * as Global from '../../../global';

const TeTable: React.FC<any> = ({ hasNoIndex = false, ...props }) => {
  const { pagination, columns } = props;
  console.log({ pagination });
  const [offset, setOffset] = useState<any>(1);
  const size = pagination?.size || 24;

  const _columns = useMemo(() => {
    if (!hasNoIndex) {
      return [
        {
          title: 'ردیف',
          key: 'indexNumber',
          dataIndex: 'indexNumber',
          render: (_: any, item: any, index: any) => {
            return (
              <IndexWrapper>
                {!pagination ? index + 1 : (offset - 1) * size + index + 1}
              </IndexWrapper>
            );
          },
        },
        ...columns,
      ];
    } else {
      return columns;
    }
  }, [offset, columns, hasNoIndex]);

  const handlePagination = (page: any) => {
    setOffset(page);
    (pagination as any)?.onChange && (pagination as any)?.onChange(page);
  };

  const EmptyRender = () => (
    <EmptyWrapper>
      <IoFileTrayFullOutline size={64} />
      <Message>{'موردی برای نمایش وجود ندارد'}</Message>
    </EmptyWrapper>
  );

  return (
    <Wrapper alignment={props?.alignment}>
      <>
        <ConfigProvider
          locale={fa_IR}
          direction={'rtl'}
          renderEmpty={() => <EmptyRender />}>
          <ModifiedTable
            {...props}
            rowClassName={(record: any, index: number) =>
              index % 2 !== 0 ? 'table-row-dark' : 'table-row-light'
            }
            rowKey={(record: any) => record?.id}
            columns={[..._columns]}
            pagination={false}
          />
        </ConfigProvider>
        {pagination && pagination?.total > size && (
          <PaginationWrapper>
            <Pagination
              pageSize={(pagination as any)?.pageSize || 24}
              current={offset}
              onChange={handlePagination}
              total={(pagination as any)?.total}
              showSizeChanger={false}
            />
          </PaginationWrapper>
        )}
      </>
    </Wrapper>
  );
};
const Wrapper = styled.div<any>`
  .ant-table {
    background-color: transparent !important;
  }

  .table-row-dark {
    background-color: var(--bkg-color-tint) !important;
  }

  .table-row-light {
    background-color: transparent !important;
  }

  thead th.ant-table-cell,
  thead td.ant-table-cell {
    background-color: transparent !important;
    color: var(--text-color) !important;
    text-align: ${(props) => props?.alignment || 'center'} !important;
    font-size: 0.85rem !important;
    border-bottom: 1px solid var(--cart-border-color);
    padding: 0.25rem !important;
  }

  thead th.ant-table-cell::before {
    display: none !important;
  }

  tbody td.ant-table-cell {
    text-align: ${(props) => props?.alignment || 'center'} !important;
    height: 2.5rem !important;
    padding: 0.25rem 1rem !important;
    font-size: 0.75rem !important;
    font-weight: 600 !important;
    color: var(--text-color) !important;
  }

  button {
    opacity: 0.2 !important;
    transition: all 0.15s ease-in;
  }

  .ant-table-row:hover {
    button {
      opacity: 1 !important;
    }
  }
`;

const ModifiedTable = styled(Table)``;

const EmptyWrapper = styled.div`
  height: 400px;
  ${Global.FLEX_CCC};
  gap: 1rem;
  color: var(--primary-color-tint) !important;
  background-color: transparent !important;
`;

const IndexWrapper = styled.span`
  width: 100%;
  ${Global.FLEX_CCC}
`;

const Message = styled.div`
  font-size: 1.5rem;
  font-weight: 500;
  color: var(--primary-color-tint) !important;
`;

export const PaginationWrapper = styled.div`
  .ant-pagination {
    display: flex !important;
    justify-content: center;
    align-items: center;
    height: 3.5rem;
    direction: ltr !important;
  }

  .ant-pagination-item {
    font-family: IRANSans !important;
    border: 2px solid transparent !important;

    a {
      color: var(--text-color);
      font-family: IRANSans !important;
    }
  }

  button.ant-pagination-item-link {
    span {
      color: var(--text-color) !important;
    }
  }

  .ant-pagination-item-ellipsis {
    color: var(--text-color) !important;
  }

  .ant-pagination-item-active {
    background-color: transparent !important;
    ${Global.FLEX_CCC};
    color: var(--text-color) !important;
    border: 2px solid var(--primary-color) !important;
    /* border-radius: 100%;

    a {
      color: var(--text-color);
    } */
    a {
      color: var(--primary-color) !important;
    }
  }
`;
export default TeTable;
