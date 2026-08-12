import { DatePeriod2 } from "./DatePeriod2";
import { DateTimePeriod2 } from "./DateTimePeriod2";
import { DayPeriod2 } from "./DayPeriod2";
import { MonthPeriod2 } from "./MonthPeriod2";
import { QuarterPeriod2 } from "./QuarterPeriod2";
import { TimePeriod2 } from "./TimePeriod2";
import { YearMonthPeriod2 } from "./YearMonthPeriod2";
import { YearPeriod2 } from "./YearPeriod2";

/**
 * RuleValid
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface RuleValid3 {
    /** DatePeriod */
    DatePeriod?: DatePeriod2;
    /** DateTimePeriod */
    DateTimePeriod?: DateTimePeriod2;
    /** DayPeriod */
    DayPeriod?: DayPeriod2;
    /** MonthPeriod */
    MonthPeriod?: MonthPeriod2;
    /** QuarterPeriod */
    QuarterPeriod?: QuarterPeriod2;
    /** TimePeriod */
    TimePeriod?: TimePeriod2;
    /** YearMonthPeriod */
    YearMonthPeriod?: YearMonthPeriod2;
    /** YearPeriod */
    YearPeriod?: YearPeriod2;
}
