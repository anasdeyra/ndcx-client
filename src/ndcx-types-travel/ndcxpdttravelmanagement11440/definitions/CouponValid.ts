import { EffectiveDatePeriod } from "./EffectiveDatePeriod";
import { EffectiveDateTimePeriod } from "./EffectiveDateTimePeriod";

/**
 * CouponValid
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCancelRS_v1`
 */
export interface CouponValid {
    /** EffectiveDatePeriod */
    EffectiveDatePeriod?: EffectiveDatePeriod;
    /** EffectiveDateTimePeriod */
    EffectiveDateTimePeriod?: EffectiveDateTimePeriod;
}
