import React, { useEffect } from 'react';
import { getOffishReports } from '../../service';

const Reports: React.FC<any> = () => {
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {};
  return <>reports</>;
};
export default Reports;
