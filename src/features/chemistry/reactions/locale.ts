const vi = {
  reaction: {
    choose: 'Chọn phản ứng',
    custom: 'Hoặc tự nhập phương trình chưa cân bằng',
    placeholder: 'Ví dụ: CH4 + O2 -> CO2 + H2O',
    inputLabel: 'Phương trình hoá học',
    simulate: 'Mô phỏng',
    balanced: 'Phương trình đã cân bằng',
    atomsTitle: 'Số nguyên tử hai vế',
    element: 'Nguyên tố',
    before: 'Trước phản ứng',
    after: 'Sau phản ứng',
    conservationNote:
      'Nguyên tử không mất đi, không sinh ra, chỉ liên kết lại theo cách khác. Vì vậy tổng khối lượng các chất được bảo toàn.',
    bondNote: 'Liên kết cũ màu xám bị phá vỡ, liên kết mới màu vàng hình thành giữa đúng các nguyên tử đó.',
    loading: 'Đang cân bằng phương trình…',
    empty: 'Chọn hoặc nhập một phản ứng để xem.',
    stages: {
      reactants: 'Các chất tham gia',
      break: 'Liên kết cũ bị phá vỡ',
      rearrange: 'Các nguyên tử sắp xếp lại',
      form: 'Liên kết mới hình thành',
      products: 'Các chất sản phẩm',
    },
    captions: {
      reactants: 'Các phân tử chất tham gia ở trạng thái ban đầu, mỗi phân tử giữ nguyên các liên kết của nó.',
      break: 'Liên kết giữa các nguyên tử trong phân tử chất tham gia bị phá vỡ.',
      rearrange: 'Các nguyên tử không mất đi và không sinh ra, chúng chỉ di chuyển và sắp xếp lại.',
      form: 'Liên kết mới hình thành giữa các nguyên tử, tạo ra phân tử chất sản phẩm.',
      products: 'Số nguyên tử của mỗi nguyên tố trước và sau phản ứng bằng nhau.',
    },
    errors: {
      invalidFormula: 'Công thức “{{formula}}” chưa đúng. Viết hoa chữ cái đầu mỗi nguyên tố, ví dụ H2O, CO2.',
      invalidEquation: 'Phương trình cần đúng một mũi tên giữa chất tham gia và sản phẩm, ví dụ H2 + O2 -> H2O.',
      unbalanceable: 'Không cân bằng được phương trình này. Hãy kiểm tra lại các chất ở hai vế.',
      unknownMolecule: 'Chưa có mô hình 3D cho {{formulas}}. Hiện mô phỏng được các chất trong danh mục phân tử.',
      fallback: 'Chưa kết nối được máy chủ. Hãy thử lại sau.',
    },
  },
  'chemical-bonds': {
    stages: {
      atoms: 'Nguyên tử sodium và chlorine',
      transfer: 'Sodium nhường 1 electron cho chlorine',
      ionicBond: 'Ion Na⁺ và Cl⁻ hút nhau: liên kết ion',
      lattice: 'Mạng tinh thể sodium chloride',
      waterAtoms: 'Nguyên tử oxygen và hydrogen',
      sharing: 'Góp chung electron',
      water: 'Phân tử nước: liên kết cộng hoá trị',
    },
    captions: {
      atoms:
        'Nguyên tử sodium (Na) có 1 electron ở lớp electron ngoài cùng, còn nguyên tử chlorine (Cl) có 7 electron ở lớp electron ngoài cùng.',
      transfer:
        'Nguyên tử sodium nhường 1 electron ở lớp ngoài cùng cho nguyên tử chlorine. Sau đó lớp electron ngoài cùng của mỗi bên đều có 8 electron, bền vững như của khí hiếm.',
      ionicBond:
        'Sodium mất 1 electron trở thành ion dương Na⁺, chlorine nhận 1 electron trở thành ion âm Cl⁻. Hai ion mang điện tích trái dấu hút nhau, tạo thành liên kết ion.',
      lattice:
        'Trong muối ăn (sodium chloride) ở thể rắn, rất nhiều ion Na⁺ và Cl⁻ hút nhau và sắp xếp xen kẽ, đều đặn theo cả ba chiều, tạo thành mạng tinh thể.',
      waterAtoms:
        'Nguyên tử oxygen (O) có 6 electron ở lớp electron ngoài cùng, mỗi nguyên tử hydrogen (H) có 1 electron.',
      sharing:
        'Nguyên tử O và mỗi nguyên tử H cùng góp 1 electron, tạo thành một cặp electron dùng chung giữa hai nguyên tử.',
      water:
        'Hai cặp electron dùng chung tạo thành hai liên kết cộng hoá trị O–H. Tính cả electron dùng chung, lớp ngoài cùng của O có 8 electron như khí hiếm neon, của mỗi H có 2 electron như khí hiếm helium.',
    },
    legend: {
      title: 'Chú thích',
      proton: 'Proton',
      neutron: 'Neutron',
      sodiumElectron: 'Electron từ nguyên tử sodium',
      chlorineElectron: 'Electron từ nguyên tử chlorine',
      sodiumIon: 'Ion dương Na⁺',
      chlorideIon: 'Ion âm Cl⁻',
      oxygenElectron: 'Electron từ nguyên tử oxygen',
      hydrogenElectron: 'Electron từ nguyên tử hydrogen',
      sharedPair: 'Cặp electron dùng chung',
    },
    shells: {
      title: 'Số electron trên từng lớp',
      element: 'Nguyên tố',
      atom: 'Nguyên tử',
      ion: 'Ion',
      molecule: 'Trong phân tử H₂O',
      sharedNote: 'Trong phân tử, mỗi electron dùng chung được tính cho cả hai nguyên tử liên kết.',
    },
    latticeNote:
      'Mỗi ion Na⁺ có 6 ion Cl⁻ ở gần nhất, mỗi ion Cl⁻ cũng có 6 ion Na⁺ ở gần nhất. Trong tinh thể, số ion Na⁺ bằng số ion Cl⁻.',
  },
}

const en: typeof vi = {
  reaction: {
    choose: 'Choose a reaction',
    custom: 'Or type an unbalanced equation',
    placeholder: 'For example: CH4 + O2 -> CO2 + H2O',
    inputLabel: 'Chemical equation',
    simulate: 'Simulate',
    balanced: 'Balanced equation',
    atomsTitle: 'Atoms on each side',
    element: 'Element',
    before: 'Before',
    after: 'After',
    conservationNote:
      'Atoms are neither destroyed nor created; they only bond in a new way. That is why the total mass of the substances is conserved.',
    bondNote: 'Old bonds in grey break, and new bonds in yellow form between the very same atoms.',
    loading: 'Balancing the equation…',
    empty: 'Choose or type a reaction to view it.',
    stages: {
      reactants: 'Reactants',
      break: 'Old bonds break',
      rearrange: 'Atoms rearrange',
      form: 'New bonds form',
      products: 'Products',
    },
    captions: {
      reactants: 'The reactant molecules start out whole, each keeping its own bonds.',
      break: 'The bonds between atoms in the reactant molecules break.',
      rearrange: 'No atoms are destroyed or created; they only move and regroup.',
      form: 'New bonds form between the atoms, making the product molecules.',
      products: 'Each element has the same number of atoms before and after the reaction.',
    },
    errors: {
      invalidFormula: 'The formula “{{formula}}” is not valid. Start each element with a capital letter, for example H2O, CO2.',
      invalidEquation: 'The equation needs exactly one arrow between reactants and products, for example H2 + O2 -> H2O.',
      unbalanceable: 'This equation cannot be balanced. Check the substances on both sides.',
      unknownMolecule: 'There is no 3D model for {{formulas}} yet. Only substances in the molecule catalogue can be simulated.',
      fallback: 'Cannot reach the server. Try again later.',
    },
  },
  'chemical-bonds': {
    stages: {
      atoms: 'Sodium and chlorine atoms',
      transfer: 'Sodium gives 1 electron to chlorine',
      ionicBond: 'Na⁺ and Cl⁻ attract: an ionic bond',
      lattice: 'The sodium chloride crystal lattice',
      waterAtoms: 'Oxygen and hydrogen atoms',
      sharing: 'Sharing electrons',
      water: 'A water molecule: covalent bonds',
    },
    captions: {
      atoms: 'A sodium atom (Na) has 1 electron in its outer shell, while a chlorine atom (Cl) has 7 electrons in its outer shell.',
      transfer:
        'The sodium atom gives 1 electron from its outer shell to the chlorine atom. Afterwards the outer shell of each has 8 electrons, as stable as that of a noble gas.',
      ionicBond:
        'Having lost 1 electron, sodium becomes the positive ion Na⁺; having gained 1 electron, chlorine becomes the negative ion Cl⁻. The oppositely charged ions attract each other, forming an ionic bond.',
      lattice:
        'In solid table salt (sodium chloride), a huge number of Na⁺ and Cl⁻ ions attract each other and alternate in a regular pattern in all three directions, forming a crystal lattice.',
      waterAtoms: 'An oxygen atom (O) has 6 electrons in its outer shell, and each hydrogen atom (H) has 1 electron.',
      sharing: 'The O atom and each H atom both put in 1 electron, making a shared electron pair between the two atoms.',
      water:
        'The two shared electron pairs form two O–H covalent bonds. Counting the shared electrons, the outer shell of O has 8 electrons like the noble gas neon, and that of each H has 2 like helium.',
    },
    legend: {
      title: 'Key',
      proton: 'Proton',
      neutron: 'Neutron',
      sodiumElectron: 'Electron from the sodium atom',
      chlorineElectron: 'Electron from the chlorine atom',
      sodiumIon: 'Positive ion Na⁺',
      chlorideIon: 'Negative ion Cl⁻',
      oxygenElectron: 'Electron from the oxygen atom',
      hydrogenElectron: 'Electron from a hydrogen atom',
      sharedPair: 'Shared electron pair',
    },
    shells: {
      title: 'Electrons on each shell',
      element: 'Element',
      atom: 'Atom',
      ion: 'Ion',
      molecule: 'In the H₂O molecule',
      sharedNote: 'In a molecule, each shared electron counts for both bonded atoms.',
    },
    latticeNote:
      'Each Na⁺ ion has 6 nearest Cl⁻ ions, and each Cl⁻ ion has 6 nearest Na⁺ ions. The crystal holds as many Na⁺ ions as Cl⁻ ions.',
  },
}

export const reactionsText = { vi, en }
