import * as Global from '../../global';
import { Button, ConfigProvider, Divider, Form, InputNumber } from 'antd';
import TeInput from '../../components/wrappers/Input/TeInput';
import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import EquipmentFilter from '../../components/EquipmentFilter';
import FilterBtn from '../../components/FilterBtn';
import { GetEquipmentList } from '../../service';
import TeSelect from '../../components/wrappers/Input/TeSelect';
import _AddBtn from '../../components/AddBtn';
import { IoTrashOutline } from 'react-icons/io5';

const EquipmentField: React.FC<any> = ({
  value = [],
  onChange,
  listHeight = `calc(100vh - 21rem)`,
  grid = true,
}) => {
  const initRef = useRef(true);
  const [state, setState] = useState([]);
  const [list, setList] = useState([]);
  const [currentSelected, setCurrentSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState({
    keyword: '',
    place: 'none',
    category: 'none',
    company: 'none',
    status: 0,
  });

  const loadEquipment = async () => {
    setLoading(true);
    const { list, total } = await GetEquipmentList(query);
    setLoading(false);
    setList(list);
  };

  const submit = () => {
    const next = [...state, currentSelected];
    setState(next);
    setCurrentSelected(null);
    onChange && onChange(next);
  };

  const insert = (id: string) => {
    const item = list?.find((x) => x.id === id);
    setCurrentSelected({ ...item, count: 1 });
  };

  useEffect(() => {
    if (initRef.current && value.length !== 0) {
      initRef.current = false;
      setState(value);
    }
  }, [value]);

  useEffect(() => {
    loadEquipment();
  }, [query]);

  const search = (input: any, option: any) =>
    option?.label?.toLowerCase().includes(input.toLowerCase());

  const remove = (id: string) => {
    const next = state?.filter((x) => x.id !== id);
    setState(next);
    setCurrentSelected(null);
    onChange && onChange(next);
  };

  const changeCount = (id: string, count: number) => {
    const next = state.map((x) => {
      return x.id !== id ? x : { ...x, count };
    });
    setState(next);
    onChange && onChange(next);
  };

  return (
    <Container>
      <SelectionContainer>
        <Block>
          <Global.FieldTitle>{'جستجوی تجهیزات'}</Global.FieldTitle>

          <SelectorWrapper>
            <TeSelect
              value={currentSelected?.id}
              showSearch
              filterOption={search}
              options={list
                .filter((x) => !state.some((s) => s.id === x.id))
                .map((x) => ({
                  label: `${x?.fanni || ''} - ${x?.category || ''} - (${
                    x?.model || ''
                  }) - ${x?.amval || ''}`,
                  value: x.id,
                  ...x,
                }))}
              onChange={(item: any) => insert(item)}
              optionRender={(option: any) => (
                <OptionContainer key={option.value}>
                  <div className="fanni">
                    {' '}
                    {`(${option.data?.fanni || ''})`}
                  </div>

                  <div className="category">
                    {' '}
                    {`${option.data?.category || ''}`}
                  </div>

                  <div className="model"> {`${option.data?.model || ''}`}</div>

                  <div className="amval">
                    {' '}
                    {`(${option.data?.amval || ''})`}
                  </div>
                </OptionContainer>
              )}
            />

            <AddBtn onClick={submit} disabled={!currentSelected?.id}>
              {'ثبت'}
            </AddBtn>

            <EquipmentFilter {...{ query, setQuery }}>
              <FilterBtn />
            </EquipmentFilter>
          </SelectorWrapper>
        </Block>
      </SelectionContainer>

      <ListWrapper h={listHeight}>
        <EquipmentList grid={grid}>
          {state.map((item: any, index: number) => {
            const { id, category, amval, fanni, model, count, unique } =
              item || {};
            return (
              <div key={id} className="item">
                <div className="code-fanni">{`${fanni}`}</div>

                <div>{`${category || ''} (${model})`}</div>

                {amval && amval !== null && amval !== '0' && (
                  <div>{`(کداموال: ${amval})`}</div>
                )}

                <div className="spacer" />

                {!unique && (
                  <ConfigProvider direction="ltr">
                    <InputNumber
                      min={1}
                      value={count}
                      dir="ltr"
                      onChange={(value) => changeCount(id, value)}
                    />
                  </ConfigProvider>
                )}

                <div className="remove" onClick={() => remove(id)}>
                  <IoTrashOutline size={16} />
                </div>
              </div>
            );
          })}
        </EquipmentList>
      </ListWrapper>
    </Container>
  );
};

const AddBtn = styled(_AddBtn)`
  transition: all 0.15s linear;

  &:disabled {
    border-color: var(--input-border-color);
    color: var(--input-border-color);
  }
`;

const Container = styled.div`
  padding: 0.5rem;
`;

const SelectionContainer = styled.div`
  ${Global.FLEX_RCB}
`;

const Block = styled(Global.FieldBlock)`
  width: 100%;
`;

const SelectorWrapper = styled.div`
  ${Global.FLEX_RCB};
  gap: 0.75rem;
  margin-bottom: 0.5rem;
`;

const OptionContainer = styled.div`
  ${Global.FLEX_RCS};
  gap: 0.25rem;

  .fanni {
    font-weight: 600;
  }
`;

const ListWrapper = styled.div<any>`
  height: ${({ h }) => h};
  overflow: auto;

  &::-webkit-scrollbar {
    width: 0.5rem;
  }

  &::-webkit-scrollbar-track {
    background: var(--bkg-color);
  }

  &::-webkit-scrollbar-thumb {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb:hover {
    background-color: var(--border-tint-color);
    border-radius: 0 1rem 1rem 0;
  }
`;

const EquipmentList = styled.div<any>`
  display: ${({ grid }) => (grid ? 'grid' : 'block')};
  grid-template-columns: 1fr 1fr;
  gap: 0.25rem;

  .item {
    ${Global.FLEX_RCB};
    height: 2.5rem;
    background-color: var(--input-bg-color);
    padding: 0 0.5rem;
    gap: 0.25rem;
    border: 1px solid #ddd;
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
    }

    .remove {
      ${Global.FLEX_CCC};
      background-color: transparent;
      border: none;
      color: var(--danger-color);
      cursor: pointer;
      width: 1.5rem;
      height: 1.5rem;
      border-radius: 100%;

      &:hover {
        background-color: var(--danger-color-tint);
      }
    }
  }

  @media screen and (max-width: 1200px) {
    grid-template-columns: 1fr;
  }
`;
export default EquipmentField;
