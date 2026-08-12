import { YearPeriod4 } from "./YearPeriod4";
import { YearMonthPeriod4 } from "./YearMonthPeriod4";
import { TimePeriod4 } from "./TimePeriod4";
import { QuarterPeriod4 } from "./QuarterPeriod4";
import { MonthPeriod4 } from "./MonthPeriod4";
import { DayPeriod4 } from "./DayPeriod4";
import { DateTimePeriod4 } from "./DateTimePeriod4";
import { DatePeriod4 } from "./DatePeriod4";

/**
 * EffectivePeriod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface EffectivePeriod4 {
    /** YearPeriod */
    YearPeriod?: YearPeriod4;
    /** YearMonthPeriod */
    YearMonthPeriod?: YearMonthPeriod4;
    /** TimePeriod */
    TimePeriod?: TimePeriod4;
    /** QuarterPeriod */
    QuarterPeriod?: QuarterPeriod4;
    /** MonthPeriod */
    MonthPeriod?: MonthPeriod4;
    /** DayPeriod */
    DayPeriod?: DayPeriod4;
    /** DateTimePeriod */
    DateTimePeriod?: DateTimePeriod4;
    /** DatePeriod */
    DatePeriod?: DatePeriod4;
}
