import { YearPeriod5 } from "./YearPeriod5";
import { YearMonthPeriod5 } from "./YearMonthPeriod5";
import { TimePeriod5 } from "./TimePeriod5";
import { QuarterPeriod5 } from "./QuarterPeriod5";
import { MonthPeriod5 } from "./MonthPeriod5";
import { DayPeriod5 } from "./DayPeriod5";
import { DateTimePeriod5 } from "./DateTimePeriod5";
import { DatePeriod5 } from "./DatePeriod5";

/**
 * EffectivePeriod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRQ_v1`
 */
export interface EffectivePeriod5 {
    /** YearPeriod */
    YearPeriod?: YearPeriod5;
    /** YearMonthPeriod */
    YearMonthPeriod?: YearMonthPeriod5;
    /** TimePeriod */
    TimePeriod?: TimePeriod5;
    /** QuarterPeriod */
    QuarterPeriod?: QuarterPeriod5;
    /** MonthPeriod */
    MonthPeriod?: MonthPeriod5;
    /** DayPeriod */
    DayPeriod?: DayPeriod5;
    /** DateTimePeriod */
    DateTimePeriod?: DateTimePeriod5;
    /** DatePeriod */
    DatePeriod?: DatePeriod5;
}
