import { Offish } from '../../db/entities/offish';
import { AppDataSource as db } from '../../db/datasource';
import moment from 'moment';
import jalali from 'jalali-moment';

const handler = async (day = 7) => {
  const data = await db.manager.query(
    `
   SELECT
      COUNT( id ) AS count,
      DATE( fromDate ) AS date,
      CAST ( STRFTIME( '%Y', fromDate ) AS INTEGER ) AS creation_year,
      CAST ( STRFTIME( '%Y', 'now' ) AS INTEGER ) AS this_year,
      fromDate,
      id,
      STRFTIME( '%s', fromDate ) AS seconds,
      ( STRFTIME( '%s', 'now' ) - STRFTIME( '%s', fromDate ) ) / 86400 AS age 
    FROM
      offishs 
    WHERE
      fromDate != '0NaN-aN-aN aN:aN:aN.NaN' 
      AND creation_year > 2016 
      AND creation_year <= this_year 
      AND age >= 0 
			AND age <= ${day}
    GROUP BY
      date 
    ORDER BY
      age ASC
    `
  );

  const res = [...Array(day).keys()]
    .map((_, index) => index)
    .map((x) => new Date(Date.now() - x * 86400000))
    .map((x: Date) => moment(x).format('YYYY-MM-DD'))
    .map((x) => {
      const count = data.find((d: any) => d.date === x)?.count || 0;
      return {
        date: jalali(x).locale('fa').format('YYYY/MM/DD'),
        count,
      };
    });

  return res;
};

export const GetOffishReports: [string, any] = ['get-offish-reports', handler];
