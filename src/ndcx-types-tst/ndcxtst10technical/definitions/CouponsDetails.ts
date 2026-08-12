import { FareTattoos } from "./FareTattoos";
import { Rfics1 } from "./Rfics1";
import { ValidatingCarrier } from "./ValidatingCarrier";
import { AmbiDummy } from "./AmbiDummy";
import { Icw1 } from "./Icw1";
import { MonetaryInformation3 } from "./MonetaryInformation3";
import { TsmFlags } from "./TsmFlags";
import { ErrorWarningDescription2 } from "./ErrorWarningDescription2";
import { CreationDate1 } from "./CreationDate1";
import { BaggageInformation1 } from "./BaggageInformation1";

/** couponsDetails */
export interface CouponsDetails {
    /** productTattoo */
    productTattoo?: FareTattoos;
    /** rfisc */
    rfisc?: Rfics1;
    /** feeOwner */
    feeOwner?: ValidatingCarrier;
    /** ambiDummy */
    ambiDummy?: AmbiDummy;
    /** icw[] */
    icw?: Array<Icw1>;
    /** couponValue */
    couponValue?: MonetaryInformation3;
    /** couponFlags[] */
    couponFlags?: Array<TsmFlags>;
    /** presentToAtAndRemarks[] */
    presentToAtAndRemarks?: Array<ErrorWarningDescription2>;
    /** validityDates[] */
    validityDates?: Array<CreationDate1>;
    /** baggageInformation */
    baggageInformation?: BaggageInformation1;
}
