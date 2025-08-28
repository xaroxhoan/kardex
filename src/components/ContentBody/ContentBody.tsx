import React, { useMemo, useRef, useState } from 'react';
import { Fixed, Scrollable } from './items/ContentBodySections';
import * as Style from './styles';

interface IContentBodyProps {
  children: any;
  reverse?: boolean;
  onScrollEv?: (data: any) => void;
}

interface IContentSections {
  Fixed?: React.FC<any>;
  Scrollable?: React.FC<any>;
}

const ContentBody: React.FC<IContentBodyProps> & IContentSections = ({
  children,
  reverse = false,
  onScrollEv,
}) => {
  const scrollableEl = useRef(null);
  const lastScroll = useRef(0);

  const [_Fixed, _Scrollable] = useMemo(() => {
    let _children;
    if (!Array.isArray(children)) {
      _children = [children] as Array<any>;
    } else {
      _children = [...children];
    }
    const fixed =
      _children
        ?.filter((x) => React.isValidElement(x))
        .find((x: any) => x.props.type === 'fixed') || '';

    const scrollable =
      _children
        ?.filter((x) => React.isValidElement(x))
        .find((x) => x.props.type === 'scrollable') || '';

    return [fixed, scrollable];
  }, [children]);

  const handleScroll = (e: any) => {
    const currentScroll = scrollableEl?.current?.scrollTop;
    const pageDown = lastScroll.current < currentScroll;
    lastScroll.current = currentScroll;

    onScrollEv && onScrollEv({ currentScroll, pageDown });
  };

  return (
    <div>
      {!reverse ? (
        <>
          <Style.FixedContainer>{_Fixed}</Style.FixedContainer>

          <Style.ScrollableContainer ref={scrollableEl} onScroll={handleScroll}>
            {_Scrollable}
          </Style.ScrollableContainer>
        </>
      ) : (
        <>
          <Style.ScrollableContainer ref={scrollableEl} onScroll={handleScroll}>
            {_Scrollable}
          </Style.ScrollableContainer>

          <Style.FixedContainer>{_Fixed}</Style.FixedContainer>
        </>
      )}
    </div>
  );
};

ContentBody.Fixed = Fixed;
ContentBody.Scrollable = Scrollable;
export default ContentBody;
