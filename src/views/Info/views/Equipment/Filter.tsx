import { Popover, Tooltip } from 'antd';
import TeSelect from '../../../../components/wrappers/Input/TeSelect';
import React, { useEffect, useMemo, useState } from 'react';
import { IoClose } from 'react-icons/io5';
import { TbFilterOff } from 'react-icons/tb';
import styled from 'styled-components';
import * as Global from '../../../../global';
import { EquipmentStatusType as StatusTypes } from '../../../../model/equipment-status';
import {
  GetCategoriesList,
  GetCompaniesList,
  GetPlacesList,
} from '../../../../service';

const EquipmentFilter: React.FC<any> = ({ children, query, setQuery }) => {
  const [state, setState] = useState(false);
  const [categories, setCategories] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [places, setPlaces] = useState([]);

  const dirty = () => {
    const {status, category, company, place} = query;

    if(status !== 0) return true;

    if(category !== "none") return true;

    if(company !== "none") return true;

    if(place !== "none") return true;

    return false;
  };

  const open = () => setState(true);

  const Button = useMemo(() => {
    return React.cloneElement(children, {
      onClick: open,
      dirty: dirty(),
    });
  }, [query]);

  const loadData = async () => {
    const [_cat, _co, _places] = await Promise.all([
      GetCategoriesList({}),
      GetCompaniesList({}),
      GetPlacesList({}),
    ]);

    setCategories([
      {label: 'همه', value: 'none'}, 
      ..._cat?.list
        ?.map(({ id, name }: any) => ({ label: name, value: id }))
    ]);

    setCompanies([
      { value: 'none', label: 'همه' }, 
      ..._co?.list
        ?.map(({ id, name }: any) => ({ label: name, value: id }))
    ]);

    setPlaces([
      { value: 'none', label: 'همه' }, 
      ..._places?.list
        ?.map(({ id, name }: any) => ({ label: name, value: id }))
    ]);
  };

  useEffect(() => {
    loadData();
  }, []);

  const search = (input: any, option: any) =>
    option?.label?.toLowerCase().includes(input.toLowerCase());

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
                  status: 0,
                  company: 'none',
                  category: 'none',
                  place: 'none',
                  offset: 1,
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

          <Grid>
            <Global.FieldBlock>
              <Title>{'دسته بندی'}</Title>
              <TeSelect
                showSearch
                value={query.category}
                options={categories}
                filterOption={search}
                onChange={(category: string) =>
                  setQuery({ ...query, category, offset: 1 })
                }
              />
            </Global.FieldBlock>

            <Global.FieldBlock>
              <Title>{'شرکت سازنده'}</Title>
              <TeSelect
                showSearch
                value={query.company}
                options={companies}
                filterOption={search}
                onChange={(company: string) =>
                  setQuery({ ...query, company, offset: 1 })
                }
              />
            </Global.FieldBlock>

            <Global.FieldBlock>
              <Title>{'مکان'}</Title>
              <TeSelect
                showSearch
                value={query.place}
                options={places}
                filterOption={search}
                onChange={(place: string) =>
                  setQuery({ ...query, place, offset: 1 })
                }
              />
            </Global.FieldBlock>

            <Global.FieldBlock>
              <Title>{'وضعیت'}</Title>
              <TeSelect
                value={query.status}
                options={StatusTypes.map((x: any) => ({
                  label: x.Name_situation,
                  value: x.No,
                })).concat([
                  {
                    label: 'همه',
                    value: 0,
                  },
                ])}
                onChange={(status: number) => setQuery({ ...query, status, offset: 1})}
              />
            </Global.FieldBlock>
          </Grid>
        </Container>
      }>
      {Button}
    </Popover>
  );
};
const Container = styled.div`
  width: 400px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.5rem;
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
export default EquipmentFilter;
