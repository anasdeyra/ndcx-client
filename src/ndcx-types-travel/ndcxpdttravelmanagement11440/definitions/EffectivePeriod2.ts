import { YearPeriod2 } from "./YearPeriod2";
import { YearMonthPeriod2 } from "./YearMonthPeriod2";
import { TimePeriod2 } from "./TimePeriod2";
import { QuarterPeriod2 } from "./QuarterPeriod2";
import { MonthPeriod2 } from "./MonthPeriod2";
import { DayPeriod2 } from "./DayPeriod2";
import { DateTimePeriod2 } from "./DateTimePeriod2";
import { DatePeriod2 } from "./DatePeriod2";

/**
 * EffectivePeriod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface EffectivePeriod2 {
    /** YearPeriod */
    YearPeriod?: YearPeriod2;
    /** YearMonthPeriod */
    YearMonthPeriod?: YearMonthPeriod2;
    /** TimePeriod */
    TimePeriod?: TimePeriod2;
    /** QuarterPeriod */
    QuarterPeriod?: QuarterPeriod2;
    /** MonthPeriod */
    MonthPeriod?: MonthPeriod2;
    /** DayPeriod */
    DayPeriod?: DayPeriod2;
    /** DateTimePeriod */
    DateTimePeriod?: DateTimePeriod2;
    /** DatePeriod */
    DatePeriod?: DatePeriod2;
}
