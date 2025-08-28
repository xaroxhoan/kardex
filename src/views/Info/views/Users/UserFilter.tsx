import { Popover, Button as AntBtn, Tooltip } from 'antd';
import TeSelect from '../../../../components/wrappers/Input/TeSelect';
import React, { useEffect } from 'react';
import { useMemo, useState } from 'react';
import styled from 'styled-components';
import * as Global from '../../../../global';
import { getUnitList } from '../../../../service';
import { EMPLOYEE_TYPE } from '../../../../model/employee-type';
import { TbFilterOff } from 'react-icons/tb';
import { IoClose } from 'react-icons/io5';

const UserFilter: React.FC<any> = ({ children, query, setQuery }) => {
  const [state, setState] = useState(false);
  const [units, setUnits] = useState([]);

  const open = () => setState(true);

  const loadUnits = async () => {
    const { list } = await getUnitList({});
    setUnits(
      list
        .map(({ name: label, id: value }: any) => ({ label, value }))
        .concat([{ label: 'همه', value: 'none' }])
    );
  };

  useEffect(() => {
    loadUnits();
  }, []);

  const dirty = () => {
    if (query.status !== 'none') return true;

    if (query.unit && query.unit !== 'none') return true;

    if (query.empType && query.empType !== 'none') return true;

    return false;
  };

  const Button = useMemo(() => {
    return React.cloneElement(children, {
      onClick: open,
      dirty: dirty(),
    });
  }, [query]);

  return (
    <Popover
      trigger="click"
      open={state}
      placement="rightTop"
      content={
        <Container>
          <ActionBar>
            <ClearFilter
              onClick={() =>
                setQuery({
                  ...query,
                  status: 'none',
                  unit: 'none',
                  empType: 'none',
                })
              }>
              <TbFilterOff />

              <div className="text">{'حذف فیلتر'}</div>
            </ClearFilter>

            <Tooltip title="بستن">
              <CloseBtn onClick={() => setState(false)}>
                <IoClose />
              </CloseBtn>
            </Tooltip>
          </ActionBar>

          <Title>{'رابطه فنی'}</Title>
          <TeSelect
            value={query.status || 'none'}
            onChange={(status: string) => setQuery({ ...query, status })}
            options={[
              { value: 'none', label: 'همه' },
              { value: 'fanni', label: 'عوامل فنی' },
              { value: 'non_fani', label: 'عوامل غیرفنی' },
            ]}
          />

          <Title>{'واحد'}</Title>
          <TeSelect
            value={query.unit}
            onChange={(unit: string) => setQuery({ ...query, unit })}
            options={units}
          />

          <Title>{'رابطه استخدامی'}</Title>
          <TeSelect
            value={query.empType || 'none'}
            onChange={(empType: string) => setQuery({ ...query, empType })}
            options={EMPLOYEE_TYPE.map(({ NO, Type_Estekdam }: any) => ({
              label: Type_Estekdam,
              value: NO,
            })).concat([{ value: 'none', label: 'همه' }])}
          />
        </Container>
      }>
      {Button}
    </Popover>
  );
};
const Container = styled.div`
  width: 300px;
`;

const Title = styled(Global.FieldTitle)`
  margin-top: 0.75rem;
`;

const ActionBar = styled(Global.ActionBar)`
  padding: 0;
  gap: 1rem;
  ${Global.FLEX_RCB};
`;

const Btn = styled(Global.IconButton)`
  ${Global.FLEX_RCC};
  height: 1.5rem;
  width: 1.5rem;
  border-radius: 100%;
  background-color: transparent;
  position: relative;
  font-size: 3.5rem !important;
  padding: 0.125rem;
`;

const ClearFilter = styled.button`
  ${Global.FLEX_RCC};
  border: 2px solid var(--primary-color);
  color: var(--primary-color);
  cursor: pointer;
  padding: 0 0.5rem;
  border-radius: 0.75rem;
  height: 1.5rem;
  gap: 0.25rem;
  background-color: transparent;
  font-weight: 600;

  .text {
    font-size: 0.75rem;
  }
`;

const CloseBtn = styled(Btn)`
  border: 2px solid var(--danger-color);
  color: var(--danger-color);
`;
export default UserFilter;
