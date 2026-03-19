export type PetType = 'dog' | 'cat' | 'bird' | 'small';

export type SymptomCategory = 
  | 'bleeding'
  | 'choking'
  | 'poisoning'
  | 'seizure'
  | 'heatstroke'
  | 'fracture'
  | 'burn'
  | 'eye-injury';

export type Severity = 1 | 2 | 3 | 4;

export interface SymptomData {
  id: SymptomCategory;
  label: string;
  icon: string;
  pets: PetType[];
}

export const PET_TYPES: { id: PetType; label: string; icon: string }[] = [
  { id: 'dog', label: 'Dog', icon: '🐕' },
  { id: 'cat', label: 'Cat', icon: '🐱' },
  { id: 'bird', label: 'Bird', icon: '🐦' },
  { id: 'small', label: 'Small Animal', icon: '🐹' },
];

export const SYMPTOM_CATEGORIES: SymptomData[] = [
  { id: 'bleeding', label: 'Bleeding', icon: '🩸', pets: ['dog', 'cat', 'bird', 'small'] },
  { id: 'choking', label: 'Choking', icon: '😰', pets: ['dog', 'cat', 'bird', 'small'] },
  { id: 'poisoning', label: 'Poisoning', icon: '☠️', pets: ['dog', 'cat', 'bird', 'small'] },
  { id: 'seizure', label: 'Seizure', icon: '⚡', pets: ['dog', 'cat', 'bird', 'small'] },
  { id: 'heatstroke', label: 'Heatstroke', icon: '🌡️', pets: ['dog', 'cat', 'bird', 'small'] },
  { id: 'fracture', label: 'Fracture/Broken Bone', icon: '🦴', pets: ['dog', 'cat', 'small'] },
  { id: 'burn', label: 'Burn', icon: '🔥', pets: ['dog', 'cat', 'bird', 'small'] },
  { id: 'eye-injury', label: 'Eye Injury', icon: '👁️', pets: ['dog', 'cat', 'bird', 'small'] },
];

export const SEVERITY_LABELS: Record<Severity, { label: string; color: string }> = {
  1: { label: 'Low', color: 'text-safe' },
  2: { label: 'Medium', color: 'text-warning' },
  3: { label: 'High', color: 'text-orange-500' },
  4: { label: 'Critical', color: 'text-emergency' },
};

export interface FirstAidStep {
  step: number;
  instruction: string;
  warning?: string;
}

export interface FirstAidInstruction {
  id: string;
  symptom: SymptomCategory;
  pet: PetType;
  severity: Severity[];
  title: string;
  steps: FirstAidStep[];
  emergencyCall?: boolean;
}

export const FIRST_AID_INSTRUCTIONS: FirstAidInstruction[] = [
  // BLEEDING
  {
    id: 'bleeding-dog',
    symptom: 'bleeding',
    pet: 'dog',
    severity: [1, 2, 3, 4],
    title: 'Bleeding - Dog',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Stay calm and restrain your dog gently. Muzzle if necessary (do not muzzle if having breathing difficulties).' },
      { step: 2, instruction: 'Apply direct pressure to the wound using a clean cloth or gauze.' },
      { step: 3, instruction: 'Maintain pressure for at least 3-5 minutes without lifting to check.' },
      { step: 4, instruction: 'If bleeding through, add more layers without removing the first.' },
      { step: 5, instruction: 'For limb wounds, you can apply a pressure bandage. Do not use tourniquets unless trained.' },
      { step: 6, instruction: 'Keep your dog warm and calm while transporting to vet.', warning: 'Do NOT remove objects embedded in the wound. Do NOT apply tourniquet unless trained.' },
    ],
  },
  {
    id: 'bleeding-cat',
    symptom: 'bleeding',
    pet: 'cat',
    severity: [1, 2, 3, 4],
    title: 'Bleeding - Cat',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Approach calmly - cats may bite or scratch when in pain. Wrap in a towel if needed.' },
      { step: 2, instruction: 'Apply direct pressure with a clean cloth or gauze to the wound.' },
      { step: 3, instruction: 'Hold pressure for 3-5 minutes continuously.' },
      { step: 4, instruction: 'If bleeding heavily, apply firm but gentle pressure.' },
      { step: 5, instruction: 'Transport to vet immediately. Keep cat in a confined space.', warning: 'Do NOT try to remove embedded objects. Seek immediate veterinary care.' },
    ],
  },
  // CHOKING
  {
    id: 'choking-dog',
    symptom: 'choking',
    pet: 'dog',
    severity: [1, 2, 3, 4],
    title: 'Choking - Dog',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Check if your dog can breathe. Look for pawing at mouth, blue gums, or distress.' },
      { step: 2, instruction: 'Open mouth carefully and look for the obstruction. Only attempt removal if visible.' },
      { step: 3, instruction: 'If visible, try to remove with fingers or tweezers - be careful not to push deeper.' },
      { step: 4, instruction: 'For small dogs: Hold upside down and give 5 sharp back blows between shoulder blades.' },
      { step: 5, instruction: 'For large dogs: Stand behind, place fist below ribcage, give 5 abdominal thrusts.' },
      { step: 6, instruction: 'Check mouth after each set. Repeat until object is removed or vet is reached.', warning: 'Do NOT use your fingers blindly in throat. Do NOT attempt Heimlich without proper technique.' },
    ],
  },
  {
    id: 'choking-cat',
    symptom: 'choking',
    pet: 'cat',
    severity: [1, 2, 3, 4],
    title: 'Choking - Cat',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Wrap cat in towel to restrain safely.' },
      { step: 2, instruction: 'Open mouth by pressing corners gently. Look for obstruction.' },
      { step: 3, instruction: 'If visible, try to remove with tweezers - be extremely careful.' },
      { step: 4, instruction: 'Hold cat with head down and give 5 firm back blows.' },
      { step: 5, instruction: 'Check mouth after each attempt.' },
      { step: 6, instruction: 'Get to vet immediately even if object seems dislodged.', warning: 'Cats have delicate throats. Be very gentle to avoid injury.' },
    ],
  },
  // POISONING
  {
    id: 'poisoning-dog',
    symptom: 'poisoning',
    pet: 'dog',
    severity: [1, 2, 3, 4],
    title: 'Poisoning - Dog',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Remove your dog from the source of poison if safe to do so.' },
      { step: 2, instruction: 'Identify the poison if possible - save packaging or take photo.' },
      { step: 3, instruction: 'Call Pet Poison Helpline or your vet IMMEDIATELY.' },
      { step: 4, instruction: 'Do NOT induce vomiting unless specifically told to by a vet.' },
      { step: 5, instruction: 'If poison is on skin/fur, wash with mild soap and water.' },
      { step: 6, instruction: 'Transport to vet with poison container/packaging.', warning: 'NEVER induce vomiting for: caustic substances, petroleum products, or sharp objects. Time is critical - call vet now.' },
    ],
  },
  {
    id: 'poisoning-cat',
    symptom: 'poisoning',
    pet: 'cat',
    severity: [1, 2, 3, 4],
    title: 'Poisoning - Cat',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Cats are sensitive to many human foods and plants. Note what was ingested.' },
      { step: 2, instruction: 'Remove cat from area and prevent further exposure.' },
      { step: 3, instruction: 'Call vet or Pet Poison Helpline immediately - they will advise next steps.' },
      { step: 4, instruction: 'Do NOT induce vomiting - some toxins cause more damage coming back up.' },
      { step: 5, instruction: 'Bring sample/packaging of poison to vet.' },
      { step: 6, instruction: 'Keep cat calm and warm during transport.', warning: 'Common cat toxins: lilies, antifreeze, chocolate, ibuprofen, essential oils. Seek immediate help.' },
    ],
  },
  // SEIZURE
  {
    id: 'seizure-dog',
    symptom: 'seizure',
    pet: 'dog',
    severity: [1, 2, 3, 4],
    title: 'Seizure - Dog',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Stay calm. Most seizures last less than 2 minutes.' },
      { step: 2, instruction: 'Clear the area - move furniture and other objects away.' },
      { step: 3, instruction: 'DO NOT put your hands near mouth. Dogs do not swallow tongue.' },
      { step: 4, instruction: 'Turn off lights and reduce noise/stimulation.' },
      { step: 5, instruction: 'Time the seizure - note when it starts and stops.' },
      { step: 6, instruction: 'After seizure, comfort your dog and keep them warm. Vet visit required.', warning: 'Do NOT restrain dog during seizure. Do NOT put anything in mouth. Call vet immediately.' },
    ],
  },
  {
    id: 'seizure-cat',
    symptom: 'seizure',
    pet: 'cat',
    severity: [1, 2, 3, 4],
    title: 'Seizure - Cat',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Keep calm - seizures in cats can be frightening but stay focused.' },
      { step: 2, instruction: 'Move away any objects that could hurt your cat.' },
      { step: 3, instruction: 'Do NOT try to hold or restrain your cat.' },
      { step: 4, instruction: 'Keep room quiet and dim lights.' },
      { step: 5, instruction: 'Record time and what happened before/during seizure.' },
      { step: 6, instruction: 'After seizure, cats may be confused. Keep them contained safely.', warning: 'Seizures lasting over 5 minutes are emergencies. Multiple seizures = emergency.' },
    ],
  },
  // HEATSTROKE
  {
    id: 'heatstroke-dog',
    symptom: 'heatstroke',
    pet: 'dog',
    severity: [1, 2, 3, 4],
    title: 'Heatstroke - Dog',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Move to cool, shaded area immediately. Turn on AC if available.' },
      { step: 2, instruction: 'Apply cool (NOT cold) water to neck, armpits, and groin area.' },
      { step: 3, instruction: 'Use wet towels but replace frequently - they trap heat.' },
      { step: 4, instruction: 'Offer small amounts of cool water to drink. Do not force.' },
      { step: 5, instruction: 'Fan your dog while wet to increase evaporative cooling.' },
      { step: 6, instruction: 'Get to vet immediately - heatstroke can cause organ damage.', warning: 'Do NOT use ice or very cold water - it causes blood vessels to constrict and slows cooling. This is life-threatening - seek immediate care.' },
    ],
  },
  {
    id: 'heatstroke-cat',
    symptom: 'heatstroke',
    pet: 'cat',
    severity: [1, 2, 3, 4],
    title: 'Heatstroke - Cat',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Move to air-conditioned or cool area immediately.' },
      { step: 2, instruction: 'Apply cool (not cold) water to paw pads, ears, and belly.' },
      { step: 3, instruction: 'Use wet cloth on head and neck area.' },
      { step: 4, instruction: 'Provide fresh, cool water to drink.' },
      { step: 5, instruction: 'Keep cat calm and minimize movement.' },
      { step: 6, instruction: 'Seek immediate veterinary care.', warning: 'Cats rarely get heatstroke but it is extremely dangerous. Brachycephalic cats (flat-faced) are at higher risk.' },
    ],
  },
  // FRACTURE
  {
    id: 'fracture-dog',
    symptom: 'fracture',
    pet: 'dog',
    severity: [1, 2, 3, 4],
    title: 'Fracture/Broken Bone - Dog',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Keep your dog as still as possible. Do not let them walk.' },
      { step: 2, instruction: 'Muzzle if needed - pain can cause even friendly dogs to bite.' },
      { step: 3, instruction: 'Do NOT try to set or realign the bone.' },
      { step: 4, instruction: 'Support the injured limb gently when moving.' },
      { step: 5, instruction: 'Use a board, blanket, or carrier as a stretcher.' },
      { step: 6, instruction: 'Transport to vet immediately. Keep dog warm.', warning: 'Do NOT apply splint unless trained. Do NOT give human pain medications.' },
    ],
  },
  {
    id: 'fracture-cat',
    symptom: 'fracture',
    pet: 'cat',
    severity: [1, 2, 3, 4],
    title: 'Fracture/Broken Bone - Cat',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Wrap cat firmly in towel to restrain. Be careful of injured area.' },
      { step: 2, instruction: 'Do NOT try to set the bone or push it back.' },
      { step: 3, instruction: 'Keep cat in small confined space for transport.' },
      { step: 4, instruction: 'Support whole body when lifting - avoid pressure on injury.' },
      { step: 5, instruction: 'Keep cat warm and calm during journey.' },
      { step: 6, instruction: 'Get to vet immediately - fractures often require surgery.', warning: 'Cats may hide pain. Any limping after trauma needs vet attention.' },
    ],
  },
  // BURN
  {
    id: 'burn-dog',
    symptom: 'burn',
    pet: 'dog',
    severity: [1, 2, 3, 4],
    title: 'Burn - Dog',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Remove from heat source if safe. Stop the burning process.' },
      { step: 2, instruction: 'Run cool (not cold) water over burn for 10-20 minutes.' },
      { step: 3, instruction: 'Do NOT apply ice, butter, ointments, or any home remedies.' },
      { step: 4, instruction: 'Cover loosely with clean, non-stick bandage or cloth.' },
      { step: 5, instruction: 'Prevent dog from licking the burn.' },
      { step: 6, instruction: 'Seek veterinary care for all but minor burns.', warning: 'Chemical burns require flushing with water for 20+ minutes. Electrical burns are internal - always see a vet.' },
    ],
  },
  {
    id: 'burn-cat',
    symptom: 'burn',
    pet: 'cat',
    severity: [1, 2, 3, 4],
    title: 'Burn - Cat',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Remove from heat source. Be careful - cat may scratch in pain.' },
      { step: 2, instruction: 'Apply cool running water for 10-20 minutes.' },
      { step: 3, instruction: 'Pat dry gently. Do NOT apply any creams or ointments.' },
      { step: 4, instruction: 'Cover with clean, non-stick dressing.' },
      { step: 5, instruction: 'Keep cat from licking affected area.' },
      { step: 6, instruction: 'All burns on cats should be seen by a vet.', warning: 'Even small burns can become infected quickly in cats. Seek professional care.' },
    ],
  },
  // EYE INJURY
  {
    id: 'eye-dog',
    symptom: 'eye-injury',
    pet: 'dog',
    severity: [1, 2, 3, 4],
    title: 'Eye Injury - Dog',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Prevent your dog from pawing at or rubbing the eye.' },
      { step: 2, instruction: 'If eye is protruding, keep it moist with saline or clean water.' },
      { step: 3, instruction: 'Do NOT attempt to remove embedded objects.' },
      { step: 4, instruction: 'Flush gently with saline if there is debris (not embedded).' },
      { step: 5, instruction: 'Keep dog calm and dim lights if light causes pain.' },
      { step: 6, instruction: 'Transport to vet immediately - eye injuries are time-sensitive.', warning: 'Do NOT apply pressure to eye. Do NOT use human eye drops without vet advice.' },
    ],
  },
  {
    id: 'eye-cat',
    symptom: 'eye-injury',
    pet: 'cat',
    severity: [1, 2, 3, 4],
    title: 'Eye Injury - Cat',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Wrap cat in towel to prevent scratching.' },
      { step: 2, instruction: 'Keep cat in dim light if eyes are sensitive.' },
      { step: 3, instruction: 'Do NOT try to remove objects from eye.' },
      { step: 4, instruction: 'If eye is out, keep it moist with saline.' },
      { step: 5, instruction: 'Keep cat contained and calm for transport.' },
      { step: 6, instruction: 'Seek immediate veterinary care.', warning: 'Eye injuries can worsen rapidly. Do not wait - see vet within hours.' },
    ],
  },
  // Bird specific
  {
    id: 'bleeding-bird',
    symptom: 'bleeding',
    pet: 'bird',
    severity: [1, 2, 3, 4],
    title: 'Bleeding - Bird',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Birds can die from blood loss quickly. Act fast.' },
      { step: 2, instruction: 'Apply cornstarch or styptic powder to wound.' },
      { step: 3, instruction: 'If no styptic, apply direct pressure with clean cloth.' },
      { step: 4, instruction: 'Do not use bandages on birds - they can cause injury.' },
      { step: 5, instruction: 'Keep bird warm and quiet.' },
      { step: 6, instruction: 'Get to avian vet immediately.', warning: 'Feather bleeding can be life-threatening. Birds hide illness - seek care even if seems fine.' },
    ],
  },
  {
    id: 'choking-bird',
    symptom: 'choking',
    pet: 'bird',
    severity: [1, 2, 3, 4],
    title: 'Choking - Bird',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Open beak carefully and look for obstruction.' },
      { step: 2, instruction: 'If visible, try to remove with tweezers - very carefully.' },
      { step: 3, instruction: 'Hold bird with head pointing down to help dislodge.' },
      { step: 4, instruction: 'Give gentle back rubs on chest area.' },
      { step: 5, instruction: 'Do not force water down throat.' },
      { step: 6, instruction: 'Transport to avian vet immediately.', warning: 'Birds have delicate airways. Be extremely gentle.' },
    ],
  },
  {
    id: 'bleeding-small',
    symptom: 'bleeding',
    pet: 'small',
    severity: [1, 2, 3, 4],
    title: 'Bleeding - Small Animal (Rabbit/Hamster)',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Small animals can go into shock from blood loss quickly.' },
      { step: 2, instruction: 'Apply gentle pressure with clean cloth.' },
      { step: 3, instruction: 'Use cornstarch for minor cuts if available.' },
      { step: 4, instruction: 'Keep animal warm and calm.' },
      { step: 5, instruction: 'Do not use standard bandages - they can injure small limbs.' },
      { step: 6, instruction: 'Get to exotic vet immediately.', warning: 'Small animals hide illness well. Any bleeding needs vet attention.' },
    ],
  },
  {
    id: 'heatstroke-small',
    symptom: 'heatstroke',
    pet: 'small',
    severity: [1, 2, 3, 4],
    title: 'Heatstroke - Small Animal',
    emergencyCall: true,
    steps: [
      { step: 1, instruction: 'Move to cool area immediately. Small animals overheat fast.' },
      { step: 2, instruction: 'Apply cool water to ears, paws, and belly.' },
      { step: 3, instruction: 'Use fan to increase air circulation.' },
      { step: 4, instruction: 'Offer cool (not cold) water to drink.' },
      { step: 5, instruction: 'Keep animal calm and still.' },
      { step: 6, instruction: 'Seek exotic vet care immediately.', warning: 'Rabbits cannot pant effectively. Heatstroke is common and deadly. Keep under 80°F (27°C).' },
    ],
  },
];

export function getInstructions(pet: PetType, symptom: SymptomCategory): FirstAidInstruction | undefined {
  return FIRST_AID_INSTRUCTIONS.find(
    i => i.pet === pet && i.symptom === symptom
  );
}

export function getAvailableSymptoms(pet: PetType): SymptomData[] {
  return SYMPTOM_CATEGORIES.filter(s => s.pets.includes(pet));
}
