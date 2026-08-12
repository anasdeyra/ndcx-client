import { YearPeriod6 } from "./YearPeriod6";
import { YearMonthPeriod6 } from "./YearMonthPeriod6";
import { TimePeriod6 } from "./TimePeriod6";
import { QuarterPeriod6 } from "./QuarterPeriod6";
import { MonthPeriod6 } from "./MonthPeriod6";
import { DayPeriod6 } from "./DayPeriod6";
import { DateTimePeriod6 } from "./DateTimePeriod6";
import { DatePeriod6 } from "./DatePeriod6";

/**
 * EffectivePeriod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface EffectivePeriod6 {
    /** YearPeriod */
    YearPeriod?: YearPeriod6;
    /** YearMonthPeriod */
    YearMonthPeriod?: YearMonthPeriod6;
    /** TimePeriod */
    TimePeriod?: TimePeriod6;
    /** QuarterPeriod */
    QuarterPeriod?: QuarterPeriod6;
    /** MonthPeriod */
    MonthPeriod?: MonthPeriod6;
    /** DayPeriod */
    DayPeriod?: DayPeriod6;
    /** DateTimePeriod */
    DateTimePeriod?: DateTimePeriod6;
    /** DatePeriod */
    DatePeriod?: DatePeriod6;
}
