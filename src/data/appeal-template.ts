import birmingham from './appeal-templates/birmingham.json';
import gatwick from './appeal-templates/gatwick.json';
import heathrow from './appeal-templates/heathrow.json';
import luton from './appeal-templates/luton.json';
import manchester from './appeal-templates/manchester.json';
import stansted from './appeal-templates/stansted.json';

const templates = {
  heathrow,
  gatwick,
  stansted,
  luton,
  manchester,
  birmingham,
};

export type AppealAirport = keyof typeof templates;

export const airports: { key: AppealAirport; label: string }[] = [
  { key: 'heathrow', label: 'Heathrow' },
  { key: 'gatwick', label: 'Gatwick' },
  { key: 'stansted', label: 'Stansted' },
  { key: 'luton', label: 'Luton' },
  { key: 'manchester', label: 'Manchester' },
  { key: 'birmingham', label: 'Birmingham' },
];

export function buildAppealTemplate(airport: AppealAirport): string[] {
  const { operatorName, landAndByelawsSentence, extraAfterPara2 } = templates[airport];
  const operatorAtSentenceStart = operatorName[0].toUpperCase() + operatorName.slice(1);

  return [
    'I appeal as the registered keeper of the vehicle. I am not obliged to identify the driver and decline to do so.',
    `1. ${operatorAtSentenceStart} cannot hold the registered keeper liable for this charge. ${landAndByelawsSentence} The land is therefore not "relevant land" under paragraph 3(1)(c) of Schedule 4 to the Protection of Freedoms Act 2012 ("POFA"). The POFA keeper liability provisions do not apply, and ${operatorName} has no lawful basis to pursue the registered keeper.`,
    `2. This charge is not a byelaw penalty. It is a contractual parking charge, which can only be claimed from the driver. If the airport wished to enforce against keepers under its byelaws, that would be a matter for the airport. ${operatorAtSentenceStart} does not own the airport and has not said it acts under the byelaws. The Private Parking Code of Practice says operators must make clear whether they are enforcing a byelaw or a contractual obligation (Annex D), and that nothing in the Code overrules byelaws.`,
    ...(extraAfterPara2 ? [extraAfterPara2] : []),
    `3. The charge was not brought to the driver's attention before the contract was formed. Under Thornton v Shoe Lane Parking [1971] 2 QB 163, terms that are not brought to the other party's attention before the contract is made do not bind them. ${operatorName} must show that the charge was clearly displayed before the vehicle entered the zone.`,
    `4. The signage does not comply with section 3 of the Private Parking Code of Practice. In particular:\n- There was no entrance sign showing that terms apply and whether payment is required (3.1.1 to 3.1.2 and Annex A).\n- The charge was not shown (3.1.3(j)) or was not in a legible font (3.1.4).\n- The signs could not be read on approach or in the lighting conditions.\nWithout clear terms shown before the driver committed to entering the zone, no valid contractual offer was made. ${operatorName} is put to strict proof, with dated photographs, of the signs in place at the time.`,
    `The registered keeper cannot be presumed or inferred to have been the driver, nor pursued under any interpretation of agency law. The Notice to Keeper can only hold the driver liable. Any reliance on Elliott v Loake would not assist: that was a criminal case decided on the evidence before the court, not a presumption that the keeper was driving. ${operatorName} has produced no evidence of who was driving.`,
    'I require this PCN to be cancelled and ask for written confirmation.',
  ];
}
