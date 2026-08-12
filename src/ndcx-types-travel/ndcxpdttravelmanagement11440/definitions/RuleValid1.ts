import { DatePeriod1 } from "./DatePeriod1";
import { DateTimePeriod1 } from "./DateTimePeriod1";
import { DayPeriod1 } from "./DayPeriod1";
import { MonthPeriod1 } from "./MonthPeriod1";
import { QuarterPeriod1 } from "./QuarterPeriod1";
import { TimePeriod1 } from "./TimePeriod1";
import { YearMonthPeriod1 } from "./YearMonthPeriod1";
import { YearPeriod1 } from "./YearPeriod1";

/**
 * RuleValid
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface RuleValid1 {
    /** DatePeriod */
    DatePeriod?: DatePeriod1;
    /** DateTimePeriod */
    DateTimePeriod?: DateTimePeriod1;
    /** DayPeriod */
    DayPeriod?: DayPeriod1;
    /** MonthPeriod */
    MonthPeriod?: MonthPeriod1;
    /** QuarterPeriod */
    QuarterPeriod?: QuarterPeriod1;
    /** TimePeriod */
    TimePeriod?: TimePeriod1;
    /** YearMonthPeriod */
    YearMonthPeriod?: YearMonthPeriod1;
    /** YearPeriod */
    YearPeriod?: YearPeriod1;
}
