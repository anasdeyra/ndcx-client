import { YearPeriod1 } from "./YearPeriod1";
import { YearMonthPeriod1 } from "./YearMonthPeriod1";
import { TimePeriod1 } from "./TimePeriod1";
import { QuarterPeriod1 } from "./QuarterPeriod1";
import { MonthPeriod1 } from "./MonthPeriod1";
import { DayPeriod1 } from "./DayPeriod1";
import { DateTimePeriod1 } from "./DateTimePeriod1";
import { DatePeriod1 } from "./DatePeriod1";

/**
 * EffectivePeriod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface EffectivePeriod1 {
    /** YearPeriod */
    YearPeriod?: YearPeriod1;
    /** YearMonthPeriod */
    YearMonthPeriod?: YearMonthPeriod1;
    /** TimePeriod */
    TimePeriod?: TimePeriod1;
    /** QuarterPeriod */
    QuarterPeriod?: QuarterPeriod1;
    /** MonthPeriod */
    MonthPeriod?: MonthPeriod1;
    /** DayPeriod */
    DayPeriod?: DayPeriod1;
    /** DateTimePeriod */
    DateTimePeriod?: DateTimePeriod1;
    /** DatePeriod */
    DatePeriod?: DatePeriod1;
}
