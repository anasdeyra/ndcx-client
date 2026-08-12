import { YearPeriod3 } from "./YearPeriod3";
import { YearMonthPeriod3 } from "./YearMonthPeriod3";
import { TimePeriod3 } from "./TimePeriod3";
import { QuarterPeriod3 } from "./QuarterPeriod3";
import { MonthPeriod3 } from "./MonthPeriod3";
import { DayPeriod3 } from "./DayPeriod3";
import { DateTimePeriod3 } from "./DateTimePeriod3";
import { DatePeriod3 } from "./DatePeriod3";

/**
 * EffectivePeriod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRQ_v1`
 */
export interface EffectivePeriod3 {
    /** YearPeriod */
    YearPeriod?: YearPeriod3;
    /** YearMonthPeriod */
    YearMonthPeriod?: YearMonthPeriod3;
    /** TimePeriod */
    TimePeriod?: TimePeriod3;
    /** QuarterPeriod */
    QuarterPeriod?: QuarterPeriod3;
    /** MonthPeriod */
    MonthPeriod?: MonthPeriod3;
    /** DayPeriod */
    DayPeriod?: DayPeriod3;
    /** DateTimePeriod */
    DateTimePeriod?: DateTimePeriod3;
    /** DatePeriod */
    DatePeriod?: DatePeriod3;
}
