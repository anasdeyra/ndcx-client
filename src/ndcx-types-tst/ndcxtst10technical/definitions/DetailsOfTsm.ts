import { PassengerTattoo } from "./PassengerTattoo";
import { TattooOfTsm1 } from "./TattooOfTsm1";
import { ValidatingCarrier } from "./ValidatingCarrier";
import { FareTattoos } from "./FareTattoos";
import { PassengerName1 } from "./PassengerName1";
import { Rfics1 } from "./Rfics1";
import { TsmTypeAndIndicators } from "./TsmTypeAndIndicators";
import { TsmFlags } from "./TsmFlags";
import { MonetaryInformation3 } from "./MonetaryInformation3";
import { BankExchangeRate } from "./BankExchangeRate";
import { TaxInformation2 } from "./TaxInformation2";
import { ErrorWarningDescription2 } from "./ErrorWarningDescription2";
import { CreatorDetails } from "./CreatorDetails";
import { CreationDate1 } from "./CreationDate1";
import { Location2 } from "./Location2";
import { CouponsDetails } from "./CouponsDetails";

/**
 * detailsOfTSM
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/TTSMRR_13_1_1A`
 */
export interface DetailsOfTsm {
    /** passengerTattoo */
    passengerTattoo?: PassengerTattoo;
    /** tattooOfTSM */
    tattooOfTSM?: TattooOfTsm1;
    /** validatingCarrier */
    validatingCarrier?: ValidatingCarrier;
    /** fareTattoos[] */
    fareTattoos?: Array<FareTattoos>;
    /** passengerName */
    passengerName?: PassengerName1;
    /** rfics[] */
    rfics?: Array<Rfics1>;
    /** tsmTypeAndIndicators[] */
    tsmTypeAndIndicators?: Array<TsmTypeAndIndicators>;
    /** tsmFlags[] */
    tsmFlags?: Array<TsmFlags>;
    /** monetaryInformation[] */
    monetaryInformation?: Array<MonetaryInformation3>;
    /** bankExchangeRate */
    bankExchangeRate?: BankExchangeRate;
    /** taxInformation[] */
    taxInformation?: Array<TaxInformation2>;
    /** freeTextData[] */
    freeTextData?: Array<ErrorWarningDescription2>;
    /** creatorDetails */
    creatorDetails?: CreatorDetails;
    /** creationDate */
    creationDate?: CreationDate1;
    /** location */
    location?: Location2;
    /** couponsDetails[] */
    couponsDetails?: Array<CouponsDetails>;
}
