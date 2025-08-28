import { Checkbox, Drawer } from 'antd';
import TeInput from '../../components/wrappers/Input/TeInput';
import React, { useEffect } from 'react';
import { useMemo, useState } from 'react';
import TeDateRangePicker from '../../components/wrappers/Input/TeDateRange';
import * as Global from '../../global';
import styled from 'styled-components';
import { TbFilterOff } from 'react-icons/tb';
import {
  getUserList,
  GetCategoriesList,
  GetEquipmentList,
  GetProgramList,
  GetCompaniesList,
} from '../../service';
import TeSelect from '../../components/wrappers/Input/TeSelect';
import { IOffishQuery } from './Home';
import { Button as AntBtn } from 'antd';

const OffishFilter: React.FC<{
  query: IOffishQuery;
  setQuery: (props: IOffishQuery) => void;
  children: any;
}> = ({ children, query, setQuery: _setQuery }) => {
  const [state, setState] = useState(false);
  const [noneFanniUsers, setNoneFanniUsers] = useState([]);
  const [fanniUsers, setFanniUsers] = useState([]);
  const [categoires, setCategories] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [equipments, setEquipments] = useState([]);

  const dirty = () => {
    if (query?.categories?.length !== 0) return true;

    if (query?.companies?.length !== 0) return true;

    if (query?.deliveries?.length !== 0) return true;

    if (query?.crew?.length !== 0) return true;

    if (query?.producers?.length !== 0) return true;

    if (query?.receiptors?.length !== 0) return true;

    if (query?.programs?.length !== 0) return true;

    if (query?.keyword !== '') return true;

    if (query?.from !== null) return true;

    if (query?.to !== null) return true;

    return false;
  };

  const open = () => setState(true);

  const Button = useMemo(() => {
    return React.cloneElement(children, {
      onClick: open,
      dirty: dirty(),
    });
  }, [query]);

  const fetch = async () => {
    const [_users, _categories, _programs, _equipments, _companies] =
      await Promise.all([
        await getUserList({}),
        await GetCategoriesList({}),
        await GetProgramList({}),
        await GetEquipmentList({}),
        await GetCompaniesList({}),
      ]);

    setNoneFanniUsers([
      ..._users?.list
        ?.filter((x: any) => !x.isFanni)
        ?.map(({ id, fullName }: any) => ({
          label: fullName,
          value: id,
        })),
    ]);

    setFanniUsers([
      ..._users?.list
        ?.filter((x: any) => x.isFanni)
        ?.map(({ id, fullName }: any) => ({
          label: fullName,
          value: id,
        })),
    ]);

    setCategories([
      ..._categories?.list?.map(({ id, name }: any) => ({
        label: name,
        value: id,
      })),
    ]);

    setPrograms([
      ..._programs?.list?.map(({ id, name }: any) => ({
        label: name,
        value: id,
      })),
    ]);

    setCompanies([
      ..._companies?.list?.map(({ id, name }: any) => ({
        label: name,
        value: id,
      })),
    ]);

    setEquipments([
      ..._equipments?.list?.map(({ id, amval, fanni, model }: any) => ({
        label: `${fanni}-${model}`,
        value: id,
      })),
    ]);
  };

  useEffect(() => {
    fetch();
  }, []);

  const search = (input: any, option: any) =>
    option?.label?.toLowerCase().includes(input.toLowerCase());

  const setQuery = (props: any) => {
    _setQuery && _setQuery({ ...props, offset: 1 });
  };

  const reset = () =>
    setQuery({
      ...query,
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

  return (
    <>
      {Button}

      <Drawer
        open={state}
        placement="left"
        onClose={() => setState(false)}
        width={650}
        extra={
          <AntBtn type="text" onClick={reset}>
            <div className="title">{'حذف فیلتر'}</div>
          </AntBtn>
        }>
        <Container>
          <Range>
            <Global.FieldTitle>{'وضعیت آفیش'}</Global.FieldTitle>
            <div>
              <Checkbox.Group
                value={query.status}
                options={[
                  { value: 1, label: 'ثبت شده' },
                  { value: 2, label: 'در حال انجام' },
                  { value: 3, label: 'پایان یافته' },
                  { value: 4, label: 'لغو شده ' },
                ]}
                onChange={(status: number[]) => setQuery({ ...query, status })}
              />
            </div>
          </Range>

          <Global.FieldBlock>
            <Global.FieldTitle>{'جستجوی کلیدواژه'}</Global.FieldTitle>
            <TeInput
              value={query?.keyword}
              onChange={(e: any) =>
                setQuery({ ...query, keyword: e?.target?.value })
              }
            />
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle>{'تهیه‌کننده'}</Global.FieldTitle>
            <TeSelect
              value={query.producers}
              mode="multiple"
              options={noneFanniUsers}
              showSearch
              filterOption={search}
              onChange={(producers: string[]) =>
                setQuery({ ...query, producers })
              }
            />
          </Global.FieldBlock>

          <Range>
            <Global.FieldTitle>{'محدوده تاریخ ثبت'}</Global.FieldTitle>
            <TeDateRangePicker
              onChange={({ fromDate, toDate }) =>
                setQuery({
                  ...query,
                  to: toDate?.toString(),
                  from: fromDate?.toString(),
                })
              }
            />
          </Range>

          <Global.FieldBlock>
            <Global.FieldTitle>{'تحویل دهنده'}</Global.FieldTitle>
            <TeSelect
              value={query.deliveries}
              mode="multiple"
              options={fanniUsers}
              showSearch
              filterOption={search}
              onChange={(deliveries: string[]) =>
                setQuery({ ...query, deliveries })
              }
            />
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle>{'تحویل گیرنده'}</Global.FieldTitle>
            <TeSelect
              value={query.receiptors}
              mode="multiple"
              options={fanniUsers}
              showSearch
              filterOption={search}
              onChange={(receiptors: string[]) =>
                setQuery({ ...query, receiptors })
              }
            />
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle>{'دسته‌بندی تجهیزات'}</Global.FieldTitle>
            <TeSelect
              value={query.categories}
              mode="multiple"
              options={categoires}
              showSearch
              filterOption={search}
              onChange={(categories: string[]) =>
                setQuery({ ...query, categoires })
              }
            />
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle>{'برنامه‌ها'}</Global.FieldTitle>
            <TeSelect
              mode="multiple"
              value={query.programs}
              options={programs}
              showSearch
              filterOption={search}
              onChange={(programs: string[]) =>
                setQuery({ ...query, programs })
              }
            />
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle>{'شرکت سازنده'}</Global.FieldTitle>
            <TeSelect
              value={query.companies}
              mode="multiple"
              options={companies}
              showSearch
              filterOption={search}
              onChange={(companies: string[]) =>
                setQuery({ ...query, companies })
              }
            />
          </Global.FieldBlock>

          <Global.FieldBlock>
            <Global.FieldTitle>{'عوامل'}</Global.FieldTitle>
            <TeSelect
              value={query.crew}
              mode="multiple"
              options={noneFanniUsers}
              showSearch
              filterOption={search}
              onChange={(crew: string[]) => setQuery({ ...query, crew })}
            />
          </Global.FieldBlock>

          <Range>
            <Global.FieldTitle>{'دستگاه'}</Global.FieldTitle>
            <TeSelect
              value={query.equipments}
              mode="multiple"
              options={equipments}
              showSearch
              filterOption={search}
              onChange={(equipments: string[]) =>
                setQuery({ ...query, equipments })
              }
            />
          </Range>
        </Container>
      </Drawer>
    </>
  );
};

const ClearFilter = styled.button`
  ${Global.FLEX_RCC};
  border: 2px solid var(--primary-color);
  color: var(--primary-color);
  cursor: pointer;
  padding: 0 0.5rem;
  border-radius: 1rem;
  height: 2rem;
  gap: 0.25rem;
  background-color: transparent;
  font-weight: 600;

  .text {
    font-size: 0.75rem;
  }

  .title {
    transform: translateY(2px);
  }
`;

const Container = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem 0.75rem;
`;

const Range = styled(Global.FieldBlock)`
  grid-column: 1/3;
  width: 100%;
`;
export default OffishFilter;
