/**
 * Example: using the NDCX typed clients.
 *
 * The two clients (TST and Travel Management) share the same NdcxClient,
 * but each TypedNdcxClient loads a different WSDL and exposes a different
 * subset of typed methods.
 *
 *   - TST          →  masterPricerSearch, pnrAddMultiElements, pnrCancel,
 *                     pnrRetrieve, pnrList, queueList, queuePlacePnr,
 *                     signOut, ticketDisplayTsmp, ticketDisplayTst
 *
 *   - Travel Mgmt  →  travelOfferPrice, travelOrderCancel, travelOrderChange,
 *                     travelOrderCreate, travelOrderPay, travelOrderReshop,
 *                     travelOrderRetrieve, travelSeatAvailability,
 *                     travelServiceList
 *
 * Both connect to the same Amadeus NDCX test endpoint:
 *   https://nodeD2.test.webservices.amadeus.com/1ASIWMETMDI
 *
 * This file is type-only — no live calls. To exercise against the test
 * endpoint, drop your credentials in .env and remove the `as never` casts.
 */

import { TypedNdcxClient as TstClient } from "../src/ndcx-types-tst/typed-client.js";
import type {
  FareMasterPricerTravelBoardSearch,
  FareMasterPricerTravelBoardSearchReply,
} from "../src/ndcx-types-tst/ndcxtst10technical/index.js";

async function searchFlights() {
  const tst = await TstClient.create({
    username: "USERNAME",
    password: "PASSWORD",
    officeId: "OFFICE1A2B3C",
    endpoint:
      "https://nodeD2.test.webservices.amadeus.com/1ASIWMETMDI",
    wsdlPath: "./NDCX_TST_1.0_Technical.wsdl",
  });

  const query: FareMasterPricerTravelBoardSearch = {
    numberOfUnit: {
      unitNumberDetail: [
        { numberOfUnits: "1", typeOfUnit: "PX" },
        { numberOfUnits: "200", typeOfUnit: "RC" },
      ],
    },
    paxReference: [{ ptc: ["ADT"], traveller: [{ ref: "1" }] }],
    fareOptions: {
      pricingTickInfo: { pricingTicketing: { priceType: ["ET", "RP", "TAC"] } },
    },
    travelFlightInfo: {
      companyIdentity: [{ carrierQualifier: "M", carrierId: ["AF"] }],
    },
    itinerary: [
      {
        requestedSegmentRef: { segRef: "1" },
        departureLocalization: { departurePoint: { locationId: "MAD" } },
        arrivalLocalization: { arrivalPointDetails: { locationId: "MIA" } },
        timeDetails: { firstDateTimeDetail: { date: "010126" } },
      },
    ],
  };

  const reply: FareMasterPricerTravelBoardSearchReply =
    await tst.masterPricerSearch(query);
  console.log(reply.recommendation?.length ?? 0, "recommendations");
}

void searchFlights;