import { YearPeriod } from "./YearPeriod";
import { YearMonthPeriod } from "./YearMonthPeriod";
import { TimePeriod } from "./TimePeriod";
import { QuarterPeriod } from "./QuarterPeriod";
import { MonthPeriod } from "./MonthPeriod";
import { DayPeriod } from "./DayPeriod";
import { DateTimePeriod } from "./DateTimePeriod";
import { DatePeriod } from "./DatePeriod";

/**
 * EffectivePeriod
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface EffectivePeriod {
    /** YearPeriod */
    YearPeriod?: YearPeriod;
    /** YearMonthPeriod */
    YearMonthPeriod?: YearMonthPeriod;
    /** TimePeriod */
    TimePeriod?: TimePeriod;
    /** QuarterPeriod */
    QuarterPeriod?: QuarterPeriod;
    /** MonthPeriod */
    MonthPeriod?: MonthPeriod;
    /** DayPeriod */
    DayPeriod?: DayPeriod;
    /** DateTimePeriod */
    DateTimePeriod?: DateTimePeriod;
    /** DatePeriod */
    DatePeriod?: DatePeriod;
}
