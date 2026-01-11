import {useEffect, useState} from 'react';
import styles from './DateTime.module.css';
import {Label} from "../../../atoms/Label";
import {HeadingSize, LabelType} from "../../../atoms/Label/Label";

export interface DateTimeProps {
  className?: string;
  blink?: boolean;
}

export const DateTime = ({ className = '', blink = false }: DateTimeProps) => {
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    return () => { clearInterval(timer); };
  }, []);

  // Format: 'mm:HH dd.MM.YYYY'
  const hours = String(dateTime.getHours()).padStart(2, '0');
  const minutes = String(dateTime.getMinutes()).padStart(2, '0');
  const day = String(dateTime.getDate()).padStart(2, '0');
  const month = String(dateTime.getMonth() + 1).padStart(2, '0');
  const year = dateTime.getFullYear();

  const dateString = `${day}.${month}.${year}`;

  return (
    <div className={[styles.container, className].filter(Boolean).join(' ')}>
      <div className={styles.content}>
        <Label
          text={hours}
          type={LabelType.HEADING}
          headingSize={HeadingSize.S}
          className={styles.hours}
        />
        <Label
          text={':'}
          type={LabelType.HEADING}
          headingSize={HeadingSize.S}
          className={[styles.colon, blink ? styles.blink : ''].filter(Boolean).join(' ')}
        />
        <Label
          text={minutes}
          type={LabelType.HEADING}
          headingSize={HeadingSize.S}
          className={styles.minutes}
        />
        <Label
          text={dateString}
          type={LabelType.HEADING}
          headingSize={HeadingSize.S}
          className={styles.date}
        />
      </div>
    </div>
  );
};

export default DateTime;
