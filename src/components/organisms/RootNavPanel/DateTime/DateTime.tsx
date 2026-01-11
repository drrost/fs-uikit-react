import {useEffect, useState} from 'react';
import './DateTime.module.css';
import {Label} from "../../../atoms/Label";
import {HeadingSize, LabelType} from "../../../atoms/Label/Label";

export interface DateTimeProps {
  /**
   * Optional additional className
   */
  className?: string;
  /**
   * Whether the colon between hours and minutes should blink
   * @default false
   */
  blink?: boolean;
}

/**
 * DateTime component that displays current time and date
 * and updates automatically every second
 */
export const DateTime = ({ className = '', blink = false }: DateTimeProps) => {
  const [dateTime, setDateTime] = useState(new Date());

  useEffect(() => {
    // Update time every second
    const timer = setInterval(() => {
      setDateTime(new Date());
    }, 1000);

    // Clean up the interval on component unmount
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
    <div className={`fs-date-time ${className}`}>
      <div className="fs-date-time__content">
        <Label
          text={hours}
          type={LabelType.HEADING}
          headingSize={HeadingSize.S}
          className="fs-date-time__hours"
        />
        <Label
          text={':'}
          type={LabelType.HEADING}
          headingSize={HeadingSize.S}
          className={`fs-date-time__colon${blink ? ' fs-date-time__colon--blink' : ''}`}
        />
        <Label
          text={minutes}
          type={LabelType.HEADING}
          headingSize={HeadingSize.S}
          className="fs-date-time__minutes"
        />
        <Label
          text={dateString}
          type={LabelType.HEADING}
          headingSize={HeadingSize.S}
          className="fs-date-time__date"
        />
      </div>
    </div>
  );
};

export default DateTime;
