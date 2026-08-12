import { EnveloppeNumberData } from "./EnveloppeNumberData";
import { LastTransmittedEnvelopeNumber } from "./LastTransmittedEnvelopeNumber";
import { PurgeDateData } from "./PurgeDateData";
import { GeneralPnrInformation } from "./GeneralPnrInformation";

/** technicalData */
export interface TechnicalData {
    /** enveloppeNumberData */
    enveloppeNumberData?: EnveloppeNumberData;
    /** lastTransmittedEnvelopeNumber */
    lastTransmittedEnvelopeNumber?: LastTransmittedEnvelopeNumber;
    /** purgeDateData */
    purgeDateData?: PurgeDateData;
    /** generalPNRInformation */
    generalPNRInformation?: GeneralPnrInformation;
}
