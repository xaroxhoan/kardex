import { AppDataSource as db } from '../../db/datasource';

const handler = async (type: 'start' | 'end') => {
  let _delivery = await db.manager.query(`
    SELECT 
      COUNT(id) as count,
      CAST( STRFTIME( '%Y', deliveryDate ) AS INTEGER ) AS creation_year,
      CAST ( STRFTIME( '%Y', 'now' ) AS INTEGER ) AS this_year,
      CAST ( STRFTIME( '%H', deliveryDate, '+4.5 hours' ) AS INTEGER ) AS creation_hour,
      STRFTIME( '%H:%M', deliveryDate, '+4.5 hours' ) AS creation_time
    FROM
      offishs 
    WHERE
      deliveryDate != '0NaN-aN-aN aN:aN:aN.NaN' 
      AND creation_year > 2016 
      AND creation_year <= this_year 
    GROUP BY
      creation_hour
    ORDER BY
      creation_hour ASC
  `);

  let _end = db.manager.query(`
    SELECT 
      COUNT(id) as count,
      CAST( STRFTIME( '%Y', toDate) AS INTEGER ) AS creation_year,
      CAST ( STRFTIME( '%Y', 'now' ) AS INTEGER ) AS this_year,
      CAST ( STRFTIME( '%H', toDate, '+4.5 hours' ) AS INTEGER ) AS creation_hour,
      STRFTIME( '%H:%M', toDate, '+4.5 hours' ) AS creation_time
    FROM
      offishs 
    WHERE
      deliveryDate != '0NaN-aN-aN aN:aN:aN.NaN' 
      AND creation_year > 2016 
      AND creation_year <= this_year 
    GROUP BY
      creation_hour
    ORDER BY
      creation_hour ASC
  `);

  let [delivery, end] = await Promise.all([_delivery, _end]);

  delivery = delivery.map(({ creation_hour, count }: any) => ({
    count,
    hour: `${creation_hour}:00`,
  }));

  end = end.map(({ creation_hour, count }: any) => ({
    count,
    hour: `${creation_hour}:00`,
  }));

  return { delivery, end };
};

export const GetOffihDeliveryByHours: [string, any] = [
  'get-offish-delivery-by-hour',
  handler,
];
