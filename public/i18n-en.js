// English dictionary.
// The interface is written in Greek in index.html; when the language is English,
// every piece of text shown on screen (and in printouts) is looked up here:
//   1. exact   – whole text, word for word
//   2. patterns – text that contains numbers, names or dates
//   3. words   – single words/phrases replaced inside any remaining text
// To add a language, copy this file and translate the right-hand side.

const exact = {
  // header / navigation
  'Πρόγραμμα Συνεργείου': 'Cleaning crew schedule',
  'Πρόγραμμα': 'Schedule', 'Στατιστικά': 'Statistics', 'Πολυκατοικίες': 'Buildings', 'Υπάλληλοι': 'Employees',
  'Άδειες & Αργίες': 'Leave & Holidays', 'Χρήστες': 'Users', 'Ρυθμίσεις': 'Settings', 'Αποσύνδεση': 'Sign out',
  'Πόλη': 'Branch', 'Φόρτωση…': 'Loading…', 'Συνδεδεμένο': 'Connected', 'Αποθήκευση…': 'Saving…', 'Αποθηκεύτηκε': 'Saved',
  'Αποθηκεύτηκε.': 'Saved.', 'Χωρίς σύνδεση · εμφανίζονται αποθηκευμένα': 'Offline · showing saved data',
  'Δημιουργία: Αθανάσιος Μουτσόγλου ·': 'Created by Athanasios Moutsoglou ·',
  'Διαχειριστής': 'Administrator', 'Υπεύθυνος βάρδιας': 'Shift supervisor', 'Υπάλληλος': 'Employee',

  // schedule
  'Προηγούμενη εβδομάδα': 'Previous week', 'Επόμενη εβδομάδα': 'Next week', 'Σήμερα': 'Today',
  'Εκτύπωση ημέρας': 'Print day', 'Εκτύπωση εβδομάδας': 'Print week', 'Φύλλα ανά υπάλληλο': 'Sheets per employee',
  'Όλη η εβδομάδα': 'Whole week', 'Εβδομάδα': 'Week',
  'πολυκατοικίες': 'buildings', 'καθαρισμός': 'cleaning', 'τελευταίο τέλος': 'last finish',
  'Απουσία': 'Absent', 'Επιστρέφει': 'Back', 'Ελεύθερος σήμερα': 'Free today', 'Ελεύθερος': 'Free',
  'Απουσιάζει σήμερα · οι πολυκατοικίες μοιράστηκαν στους άλλους': 'Absent today · buildings reassigned to others',
  'Μετακίνηση σε…': 'Move to…', 'Μετακίνηση': 'Move', 'Ανάθεση': 'Assign', '↺ Αυτόματη ανάθεση': '↺ Automatic',
  'μετακινήθηκε': 'moved', 'Χωρίς υπάλληλο': 'Unassigned', 'Ρεπό': 'Day off', 'Κλειστά': 'Closed',
  'Δεν υπάρχει πρόγραμμα σήμερα. Οι πολυκατοικίες της μεταφέρθηκαν σε άλλες ημέρες της εβδομάδας.':
    'No schedule today. Its buildings were moved to other days of the week.',
  'Καλώς ήρθατε': 'Welcome', 'Το πρόγραμμα είναι άδειο. Για να ξεκινήσετε:': 'The schedule is empty. To get started:',
  'Προσθέστε': 'Add', 'υπαλλήλους': 'employees', 'Ελέγξτε τις': 'Check the', 'από το πρότυπο.': 'from the template.',
  '(ώρα έναρξης, μετακίνηση, όρια).': '(start time, travel, limits).', 'Το πρόγραμμα βγαίνει αυτόματα εδώ.': 'The schedule appears here automatically.',
  'Ανέβασμα Excel': 'Upload Excel', 'Λήψη Excel': 'Download Excel',
  'Ώρα': 'Time', 'Πολυκατοικία': 'Building', 'Περιοχή': 'Area', 'Λεπτά': 'Minutes', 'Υπογραφή': 'Signature', 'Υπάλληλος ': 'Employee',

  // statistics
  'Περίοδος': 'Period', '1 εβδομάδα': '1 week', '4 εβδομάδες από αυτή': '4 weeks from this one', 'Ολόκληρος μήνας': 'Whole month',
  '3 μήνες (13 εβδομάδες) από αυτή': '3 months (13 weeks) from this one',
  'Εκτύπωση ωρών (υπάλληλοι & πολυκατοικίες)': 'Print hours (employees & buildings)',
  'υπάλληλοι': 'employees', 'επισκέψεις την εβδομάδα': 'visits this week', 'επισκέψεις τον μήνα': 'visits this month',
  'ώρες καθαρισμού': 'cleaning hours', 'μέσος χρόνος ανά υπάλληλο / ημέρα': 'average per employee / day',
  'επισκέψεις χωρίς υπάλληλο': 'unassigned visits',
  'Ώρες εργασίας ανά υπάλληλο': 'Working hours per employee',
  'Ώρες εργασίας = από την έναρξη της πρώτης πολυκατοικίας έως το τέλος της τελευταίας, μαζί με τις μετακινήσεις. Υπολογίζονται από το πρόγραμμα (με απουσίες, άδειες και μετακινήσεις), όχι από χτύπημα κάρτας.':
    'Working hours = from the start of the first building to the end of the last one, including travel. Calculated from the schedule (with absences, leave and moves), not from clock-in.',
  'Ώρες εργασίας = από την πρώτη έως την τελευταία πολυκατοικία της ημέρας, μαζί με τις μετακινήσεις. Υπολογίζονται από το πρόγραμμα, όχι από χτύπημα κάρτας.':
    'Working hours = from the first to the last building of the day, including travel. Calculated from the schedule, not from clock-in.',
  'Ημέρες': 'Days', 'Επισκέψεις': 'Visits', 'Ώρες καθαρισμού': 'Cleaning hours', 'Ώρες εργασίας': 'Working hours',
  'Μ.Ο. / ημέρα': 'Avg / day', 'Άδεια / απουσία': 'Leave / absence', 'Σύνολο': 'Total',
  'Ώρες ανά πολυκατοικία': 'Hours per building',
  'Πόσες φορές καθαρίστηκε κάθε πολυκατοικία στην περίοδο, πόσες ώρες συνολικά και ποιοι υπάλληλοι πήγαν.':
    'How many times each building was cleaned in the period, total hours and which employees went.',
  'Αναζήτηση πολυκατοικίας ή περιοχής': 'Search building or area', 'Διάρκεια': 'Duration', 'Ώρες': 'Hours',
  'Υπάλληλοι (φορές)': 'Employees (times)', 'Καμία πολυκατοικία.': 'No buildings.',
  'Φόρτος ανά ημέρα': 'Load per day', 'Ώρες ανά υπάλληλο': 'Hours per employee',
  'Κίτρινο: πάνω από 20% κάτω από τον μέσο όρο · δίπλα επισκέψεις και ημέρες άδειας/απουσίας':
    'Yellow: more than 20% below average · next to it: visits and days of leave/absence',
  'Περιοχές': 'Areas', 'Ώρες καθαρισμού και επισκέψεις ανά περιοχή': 'Cleaning hours and visits per area', 'Καμία επίσκεψη.': 'No visits.',
  'Συχνότητα καθαρισμού': 'Cleaning frequency', 'Διάρκεια καθαρισμού': 'Cleaning duration',
  'έως 20′': 'up to 20′', '21–30′': '21–30′', '31–45′': '31–45′', 'πάνω από 45′': 'over 45′',
  'Δεν υπάρχουν υπάλληλοι.': 'No employees.',
  'Επισκέψεις  σε σχέση με τη μέγιστη χωρητικότητα των διαθέσιμων υπαλλήλων': 'Visits compared with the maximum capacity of available employees',

  // buildings / employees
  '+ Νέα πολυκατοικία': '+ New building', 'Επικόλληση': 'Paste', '+ Νέος υπάλληλος': '+ New employee',
  'Μία πολυκατοικία ανά γραμμή:': 'One building per line:', 'Όνομα/Διεύθυνση ; Περιοχή ; Λεπτά ; Ημέρες': 'Name/Address ; Area ; Minutes ; Days',
  'Στις ημέρες γράψτε': 'In days write', '. Μπορείτε να κάνετε επικόλληση από Excel.': '. You can paste from Excel.',
  'για «2 φορές την εβδομάδα, όποτε βολεύει» ή αριθμούς ημερών, π.χ.': 'for "2 times a week, whenever it fits" or day numbers, e.g.',
  '= Δευτέρα, Τετάρτη, Παρασκευή. Αν το αφήσετε κενό σημαίνει 1 φορά την εβδομάδα. Παράδειγμα:': '= Monday, Wednesday, Friday. Leaving it empty means once a week. Example:',
  'Προσθήκη': 'Add', 'Αντικατάσταση όλων': 'Replace all', 'Δεν βρέθηκαν γραμμές.': 'No lines found.',
  'Πολυκατοικία / Διεύθυνση': 'Building / Address', 'Σταθερός': 'Fixed', 'Αυτόματα': 'Automatic',
  'Συγκεκριμένες ημέρες': 'Specific days', 'Διαγραφή': 'Delete',
  'Οι ημέρες δείχνουν πότε καθαρίζεται κάθε πολυκατοικία. «Σταθερός» σημαίνει ότι πηγαίνει πάντα ο ίδιος υπάλληλος, ακόμη και στο κυλιόμενο πρόγραμμα.':
    'Days show when each building is cleaned. "Fixed" means the same employee always goes, even with the rotating schedule.',
  'Όνομα': 'Name', 'Εργάσιμες ημέρες': 'Working days', 'Μέγ. ανά ημέρα': 'Max per day', 'Σταθερές πολυκατοικίες': 'Fixed buildings',
  'Κενό «Μέγ. ανά ημέρα» = χρησιμοποιείται η γενική ρύθμιση.': 'Empty "Max per day" = the general setting is used.',
  'Καμία πολυκατοικία': 'No buildings',

  // leave & holidays
  'Από': 'From', 'Έως': 'To', 'Τύπος': 'Type', 'Άδεια': 'Leave', 'Ασθένεια': 'Sick leave', 'Άλλο': 'Other',
  'Σημείωση': 'Note', 'προαιρετικά': 'optional', 'Καταχώριση άδειας': 'Add leave', 'Εργάσιμες': 'Working days',
  'Δεν υπάρχουν άδειες. Καταχωρίστε την πρώτη από τη φόρμα.': 'No leave yet. Add the first one with the form.',
  'τώρα': 'now', 'προσεχώς': 'upcoming', 'Σύνολα έτους': 'Totals for the year',
  'Αργίες & κλειστές ημέρες': 'Holidays & closed days',
  'Τις κλειστές ημέρες δεν βγαίνει πρόγραμμα. Οι πολυκατοικίες εκείνης της ημέρας πάνε αυτόματα σε άλλη μέρα της ίδιας εβδομάδας. Οι επίσημες αργίες υπολογίζονται μόνες τους κάθε χρόνο, μαζί με όσες εξαρτώνται από το Πάσχα. Ξετικάρετε όποια αργία δουλεύετε.':
    'No schedule is made on closed days. Buildings of that day move automatically to another day of the same week. Public holidays (Greece) are calculated every year, including those that depend on Easter. Untick any holiday you work.',
  'Προηγούμενο έτος': 'Previous year', 'Επόμενο έτος': 'Next year', 'Ημερομηνία': 'Date', 'Ημέρα': 'Day',
  'Αργία / λόγος': 'Holiday / reason', 'δική σας': 'custom', 'Σαββατοκύριακο': 'Weekend', 'Σάββατο': 'Saturday', 'Κυριακή': 'Sunday',
  'Κλειστά από': 'Closed from', 'Λόγος': 'Reason', 'π.χ. Πολιούχος, γιορτινό κλείσιμο': 'e.g. local holiday, seasonal closure',
  'Προσθήκη κλειστών ημερών': 'Add closed days',
  'Η ημερομηνία «Έως» είναι πριν από το «Από».': 'The "To" date is before the "From" date.',
  'Συμπληρώστε υπάλληλο και ημερομηνίες.': 'Fill in employee and dates.', 'Συμπληρώστε ημερομηνίες και λόγο.': 'Fill in dates and reason.',
  // Greek public holidays
  'Πρωτοχρονιά': "New Year's Day", 'Θεοφάνια': 'Epiphany', 'Καθαρά Δευτέρα': 'Clean Monday', '25η Μαρτίου': 'Independence Day (25 March)',
  'Μεγάλη Παρασκευή': 'Good Friday', 'Δευτέρα του Πάσχα': 'Easter Monday', 'Πρωτομαγιά': 'Labour Day', 'Αγίου Πνεύματος': 'Whit Monday',
  'Κοίμηση της Θεοτόκου': 'Assumption Day', '28η Οκτωβρίου': 'Ochi Day (28 October)', 'Χριστούγεννα': 'Christmas Day', 'Σύναξη της Θεοτόκου': 'Boxing Day',

  // users
  'Email': 'Email', 'Ρόλος': 'Role', 'Υπάλληλος στο πρόγραμμα': 'Employee in the schedule', 'Διαχειριστής όλων των πόλεων': 'Administrator of all branches',
  'Δημιουργία χρήστη': 'Create user', 'Ενεργός': 'Active', 'Ναι': 'Yes', 'Όχι': 'No', 'Email κωδικού': 'Password email',
  'εσείς': 'you', 'Όλες οι πόλεις': 'All branches', '— χωρίς πόλη': '— no branch', 'π.χ. Όλγα': 'e.g. Olga', 'Ρόλοι': 'Roles',
  ': όλα, μαζί με Ρυθμίσεις και Χρήστες.': ': everything, including Settings and Users.',
  ': πρόγραμμα, απουσίες, άδειες, αργίες, πολυκατοικίες, υπάλληλοι, στατιστικά. Όχι Ρυθμίσεις και Χρήστες.': ': schedule, absences, leave, holidays, buildings, employees, statistics. Not Settings or Users.',
  ': βλέπει μόνο το δικό του πρόγραμμα, 6 εβδομάδες μπροστά, και το τυπώνει.': ': sees only their own schedule, 6 weeks ahead, and can print it.',
  'Ο νέος χρήστης παίρνει email για να ορίσει μόνος του τον κωδικό του. Ένας χρήστης που φεύγει απενεργοποιείται και δεν μπορεί πια να μπει.':
    'A new user gets an email to set their own password. A user who leaves is deactivated and can no longer sign in.',
  'Δημιουργία…': 'Creating…', 'Ο χρήστης ενημερώθηκε': 'User updated',
  'Διαλέξτε σε ποιον υπάλληλο του προγράμματος αντιστοιχεί.': 'Choose which employee in the schedule this user is.',

  // settings
  'Ώρα έναρξης': 'Start time', 'Μετακίνηση μεταξύ πολυκατοικιών (λεπτά)': 'Travel between buildings (minutes)',
  'Στην ίδια περιοχή. Αλλαγή περιοχής μετράει διπλάσιο χρόνο.': 'Within the same area. Changing area counts double.',
  'Μέγιστες πολυκατοικίες ανά υπάλληλο / ημέρα': 'Maximum buildings per employee / day',
  'Μέγιστη διάρκεια βάρδιας (λεπτά)': 'Maximum shift length (minutes)', 'Μαζί με τις μετακινήσεις. 480 = 8 ώρες.': 'Including travel. 480 = 8 hours.',
  'Κυλιόμενο πρόγραμμα': 'Rotating schedule', 'Όχι, σταθερές αναθέσεις': 'No, fixed assignments',
  'Ναι, εναλλαγή κάθε εβδομάδα': 'Yes, rotate every week', 'Ναι, εναλλαγή κάθε 2 εβδομάδες': 'Yes, rotate every 2 weeks', 'Ναι, εναλλαγή κάθε ημέρα': 'Yes, rotate every day',
  'Οι υπάλληλοι αλλάζουν δρομολόγια με τη σειρά, ώστε να γνωρίζουν όλοι όλες τις πολυκατοικίες.': 'Employees rotate routes in turn, so everyone gets to know every building.',
  'Πόλεις': 'Branches',
  'Κάθε πόλη έχει δικά της δεδομένα, πρόγραμμα και χρήστες. Τη βλέπετε μόνο εσείς, ως διαχειριστής όλων των πόλεων.':
    'Each branch has its own data, schedule and users. Only you see this, as administrator of all branches.',
  'Όνομα πόλης': 'Branch name', 'ανοιχτή τώρα': 'open now', 'Νέα πόλη, π.χ. Βόλος': 'New branch, e.g. Athens', 'Προσθήκη πόλης': 'Add branch',
  'Δεδομένα': 'Data',
  'Αντίγραφο ασφαλείας ως κείμενο και επαναφορά. Για τακτικό αντίγραφο χρησιμοποιήστε τη «Λήψη Excel».': 'Backup as text and restore. For regular backups use "Download Excel".',
  'Αντιγραφή αντιγράφου': 'Copy backup', 'Φόρτωση δοκιμαστικών (demo)': 'Load demo data', 'Διαγραφή όλων των δεδομένων': 'Delete all data',
  'Επικολλήστε εδώ αντίγραφο για επαναφορά': 'Paste a backup here to restore', 'Επαναφορά από κείμενο': 'Restore from text',
  'Το κείμενο δεν είναι έγκυρο αντίγραφο.': 'The text is not a valid backup.', 'Έγινε επαναφορά.': 'Restored.',
  'Αντιγράφηκε. Κρατήστε το σε ένα αρχείο κειμένου.': 'Copied. Keep it in a text file.', 'Αντιγράψτε το κείμενο από το πλαίσιο.': 'Copy the text from the box.',
  'Να αντικατασταθούν ΟΛΑ τα δεδομένα με δοκιμαστικά (demo); Τα τωρινά θα χαθούν.': 'Replace ALL data with demo data? Current data will be lost.',
  'Σίγουρα; Προτείνεται πρώτα «Λήψη Excel» για αντίγραφο.': 'Are you sure? "Download Excel" first is recommended as a backup.',
  'Τα δεδομένα διαγράφηκαν': 'Data deleted', 'Το Excel κατέβηκε': 'Excel downloaded',

  // dialogs
  'Ναι ': 'Yes', 'Άκυρο': 'Cancel', 'Εντάξει': 'OK', 'Προσθήκη ': 'Add', 'Αντικατάσταση': 'Replace',

  // login
  'Σύνδεση': 'Sign in', 'Κωδικός': 'Password', 'Ξέχασα τον κωδικό': 'Forgot password', 'Σύνδεση…': 'Signing in…',
  'Πρώτη ρύθμιση': 'First setup', 'Δεν υπάρχει ακόμη κανένας χρήστης. Δημιουργήστε τον πρώτο': 'There are no users yet. Create the first',
  'διαχειριστή όλων των πόλεων': 'administrator of all branches', '. Τους υπόλοιπους τους προσθέτετε μετά από την καρτέλα «Χρήστες».': '. Add everyone else later from the "Users" tab.',
  'Κωδικός (τουλάχιστον 8 χαρακτήρες)': 'Password (at least 8 characters)', 'Ξανά ο κωδικός': 'Repeat password', 'Δημιουργία διαχειριστή': 'Create administrator',
  'Οι δύο κωδικοί δεν είναι ίδιοι.': 'The two passwords do not match.', 'Γράψτε πρώτα το email σας και πατήστε ξανά.': 'Type your email first and press again.',
  'Αν υπάρχει λογαριασμός με αυτό το email, στάλθηκε σύνδεσμος για νέο κωδικό. Ελέγξτε και τα ανεπιθύμητα.': 'If an account exists for this email, a password reset link was sent. Check your spam folder too.',
  'Λάθος email ή κωδικός.': 'Wrong email or password.', 'Το email δεν είναι σωστό.': 'The email is not valid.',
  'Πολλές προσπάθειες. Δοκιμάστε ξανά σε λίγα λεπτά.': 'Too many attempts. Try again in a few minutes.', 'Δεν υπάρχει σύνδεση στο ίντερνετ.': 'No internet connection.',
  'Υπάρχει ήδη λογαριασμός με αυτό το email.': 'An account with this email already exists.', 'Ο κωδικός είναι πολύ αδύναμος.': 'The password is too weak.',
  'Δεν έχετε δικαίωμα για αυτή την ενέργεια.': 'You do not have permission for this action.', 'Ο λογαριασμός είναι απενεργοποιημένος.': 'The account is disabled.',
  'Ο λογαριασμός σας δεν έχει οριστεί σε πόλη. Επικοινωνήστε με τον διαχειριστή.': 'Your account has no branch. Contact the administrator.',
  'Λείπουν οι ρυθμίσεις Firebase': 'Firebase settings missing',

  // employee view
  'Εκτύπωση εβδομάδας ': 'Print week', 'σήμερα': 'today',
  'Δεν υπάρχει ακόμη πρόγραμμα για εσάς. Θα εμφανιστεί μόλις το ετοιμάσει ο διαχειριστής.': 'There is no schedule for you yet. It will appear once the administrator prepares it.',
  'Ο λογαριασμός σας δεν έχει συνδεθεί ακόμη με υπάλληλο του προγράμματος. Επικοινωνήστε με τον διαχειριστή.': 'Your account is not linked to an employee in the schedule yet. Contact the administrator.',

  // import / excel
  'Δεν φόρτωσε το εργαλείο για Excel. Ελέγξτε τη σύνδεση στο ίντερνετ και δοκιμάστε ξανά.': 'The Excel tool did not load. Check your internet connection and try again.',
  'Δεν φόρτωσε το εργαλείο για Excel. Ελέγξτε τη σύνδεση στο ίντερνετ.': 'The Excel tool did not load. Check your internet connection.',
  'Δεν βρέθηκαν γραμμές στο αρχείο. Η πρώτη γραμμή πρέπει να έχει επικεφαλίδες, π.χ. Πολυκατοικία, Περιοχή, Λεπτά, Φορές/εβδομάδα, Ημέρες.':
    'No rows found in the file. The first row must have headers, e.g. Building, Area, Minutes, Times/week, Days.',

  // day names on their own
  'Δευτέρα': 'Monday', 'Τρίτη': 'Tuesday', 'Τετάρτη': 'Wednesday', 'Πέμπτη': 'Thursday', 'Παρασκευή': 'Friday',
  'Δε': 'Mon', 'Τρ': 'Tue', 'Τε': 'Wed', 'Πε': 'Thu', 'Πα': 'Fri',

  // demo areas
  'Κέντρο': 'Centre', 'Βόρεια': 'North', 'Νότια': 'South', 'Ανατολικά': 'East', 'Δυτικά': 'West', 'Παραλία': 'Seaside',
  'Κεντρικό': 'Main', 'επισκέψεις/εβδομάδα': 'visits/week', 'Αγ. Λαζάρου 12 ; Κέντρο ; 40 ; 2x': 'Oak St 12 ; Centre ; 40 ; 2x', 'Νέα πολυκατοικία': 'New building', 'Νέος υπάλληλος': 'New employee'
};

const D = '(Δευτέρα|Τρίτη|Τετάρτη|Πέμπτη|Παρασκευή|Monday|Tuesday|Wednesday|Thursday|Friday)';
const patterns = [
  // headers like "Δευτέρα 07/12"
  [new RegExp('^' + D + ' (\\d\\d/\\d\\d)$'), (m, d, t) => d + ' ' + t],
  [new RegExp('^Ρεπό \\(' + D + ' δεν εργάζεται\\)$'), (m, d) => 'Day off (does not work on ' + d + ')'],
  [new RegExp('^Πρόγραμμα ' + D + ' (.+)$'), (m, d, t) => 'Schedule ' + d + ' ' + t],
  [/^Κλειστά: (.+)\.$/, (m, n) => 'Closed: ' + n + '.'],
  [/^Κλειστά · (.+)$/, (m, n) => 'Closed · ' + n],
  [/^(.+) έως (\d\d\/\d\d)(?: · (.+))?$/, (m, a, d, n) => a + ' until ' + d + (n ? ' · ' + n : '')],
  [/^έως (.+)$/, 'until $1'],
  [/^(\d+) πολυκ\. · (.+)$/, (m, n, r) => n + ' bldg · ' + r.replace('τέλος', 'ends')],
  [/^· (\d+) πολυκατοικίες · (.+)$/, '· $1 buildings · $2'],
  [/^(\d+)× \/ εβδομάδα \(αυτόματα\)$/, '$1× / week (automatic)'],
  [/^(\d+)× \/ εβδομάδα$/, '$1× / week'],
  [/^Συγκεκρ\. ημέρες (\d+)×$/, 'Specific days $1×'],
  [/^(\d+) ημ\.$/, '$1 days'],
  [/^\((\d+) τώρα\) και$/, '($1 now) and'],
  [/^\((\d+) τώρα\) από τις καρτέλες τους, ή με$/, '($1 now) from their tabs, or with'],
  [/^\(εβδομάδα (.+): επισκέψεις \/ χωρητικότητα\)$/, '(week $1: visits / capacity)'],
  [/^Επισκέψεις \(σύνολο (\d+) εβδομάδων\) σε σχέση με τη μέγιστη χωρητικότητα των διαθέσιμων υπαλλήλων$/, 'Visits (total of $1 weeks) compared with the maximum capacity of available employees'],
  [/^Συνολικά (\d+) επισκέψεις την εβδομάδα σύμφωνα με τις πολυκατοικίες\.$/, 'In total $1 visits a week according to the buildings.'],
  [/^επισκέψεις σε (\d+) εβδομάδες$/, 'visits in $1 weeks'],
  [/^υπάλληλοι σε δουλειά · (\d+) απόντες\/ρεπό$/, 'employees working · $1 absent/day off'],
  [/^Σύνολο (\d+) πολυκατοικίες$/, 'Total $1 buildings'],
  [/^(.+) · εβδομάδα (.+)$/, '$1 · week $2'],
  [/^Εβδομαδιαίο πρόγραμμα (.+)$/, 'Weekly schedule $1'],
  [/^Ώρες εργασίας υπαλλήλων · (.+)$/, 'Employee working hours · $1'],
  [/^Ώρες ανά πολυκατοικία · (.+)$/, 'Hours per building · $1'],
  [/^Φόρτωση (.+)…$/, 'Loading $1…'],
  [/^Τελευταία ενημέρωση: (.+)$/, 'Last updated: $1'],
  [/^Δεδομένα \((.+)\)$/, 'Data ($1)'],
  [/^Προστέθηκαν (\d+)\.$/, 'Added $1.'],
  [/^Προστέθηκε: (.+)\. Το πρόγραμμα ενημερώθηκε\.$/, 'Added: $1. The schedule was updated.'],
  [/^Καταχωρίστηκε: (.+), (\d+) εργάσιμες ημέρες\. Το πρόγραμμα ενημερώθηκε\.$/, 'Saved: $1, $2 working days. The schedule was updated.'],
  [/^Ο υπάλληλος έχει ήδη άδεια (.+) που συμπίπτει\.$/, 'The employee already has overlapping leave $1.'],
  [/^Η πόλη «(.+)» προστέθηκε\. Διαλέξτε τη από το μενού πάνω δεξιά για να βάλετε δεδομένα και χρήστες\.$/, 'Branch "$1" added. Choose it from the menu at the top right to add data and users.'],
  [/^Ο χρήστης «(.+)» \((.+)\) δημιουργήθηκε\. Στάλθηκε email στο (.+) για να ορίσει τον κωδικό του \(ελέγξτε και τα ανεπιθύμητα\)\.$/, (m, n, b, e) => 'User "' + n + '" (' + b + ') created. An email was sent to ' + e + ' to set a password (check spam too).'],
  [/^Στάλθηκε email στο (.+) για νέο κωδικό\.$/, 'A password email was sent to $1.'],
  [/^Διαγραφή της πολυκατοικίας «(.+)»;$/, 'Delete building "$1"?'],
  [/^Διαγραφή του\/της «(.+)»; Οι σταθερές πολυκατοικίες του\/της θα γίνουν αυτόματες\.$/, 'Delete "$1"? Their fixed buildings will become automatic.'],
  [/^Διαγραφή της άδειας του\/της «(.+)» \((.+)\);$/, 'Delete leave of "$1" ($2)?'],
  [/^Διαγραφή των κλειστών ημερών «(.+)»;$/, 'Delete closed days "$1"?'],
  [/^Διαγραφή ΟΛΩΝ των δεδομένων της πόλης «(.+)» \(πολυκατοικίες, υπάλληλοι, άδειες, κλειστές ημέρες\); Οι ρυθμίσεις και οι χρήστες μένουν\. Δεν αναιρείται\.$/, 'Delete ALL data of branch "$1" (buildings, employees, leave, closed days)? Settings and users stay. This cannot be undone.'],
  [/^Επαναφορά από το κείμενο; Τα τρέχοντα δεδομένα θα αντικατασταθούν\.$/, 'Restore from text? Current data will be replaced.'],
  [/^Ο λογαριασμός (.*) δεν είναι ενεργός\. Επικοινωνήστε με τον διαχειριστή\.$/, 'The account $1 is not active. Contact the administrator.'],
  [/^Δεν αποθηκεύτηκε: (.+)$/, 'Not saved: $1'],
  [/^Το πρόγραμμα των υπαλλήλων δεν ενημερώθηκε: (.+)$/, 'Employee schedules were not updated: $1'],
  [/^Σφάλμα: (.+)$/, 'Error: $1'],
  [/^Δεν έγινε η λήψη \((.+)\)\.$/, 'Download failed ($1).'],
  [/^Το αρχείο «(.+)» δεν διαβάστηκε\. Αποθηκεύστε το ως \.xlsx και δοκιμάστε ξανά\.$/, 'The file "$1" could not be read. Save it as .xlsx and try again.'],
  [/^(\d+) πολυκατοικίες χωρίς υπάλληλο\.$/, '$1 buildings without an employee.'],
  [/^Δεν χωράνε στα όρια/, 'They do not fit within the limits (max per day or shift length). Assign them manually below, raise the limits in Settings, or spread them over other days.'],
  [/^(\d+) επισκέψεις χωρίς υπάλληλο$/, '$1 unassigned visits'],
  [/^μέσα στην εβδομάδα\. Ανοίξτε την ημέρα για να τις αναθέσετε\.$/, 'this week. Open the day to assign them.'],
  [/^(\d+)η (Μαρτίου|Οκτωβρίου)$/, (m, d, mo) => d + (mo === 'Μαρτίου' ? ' March' : ' October')]
];
// Import dialog (multi-line)
patterns.push([/^Βρέθηκαν στο «(.+?)»:\n([\s\S]*)$/, (m, f, rest) => 'Found in "' + f + '":\n' + rest
  .replace(/• (\d+) πολυκατοικίες/, '• $1 buildings').replace(/• (\d+) υπάλληλοι/, '• $1 employees').replace(/^π\.χ\. /m, 'e.g. ')
  .replace('«Προσθήκη» κρατά ό,τι υπάρχει και ενημερώνει όσα έχουν το ίδιο όνομα. «Αντικατάσταση» σβήνει τα παλιά', '"Add" keeps existing data and updates items with the same name. "Replace" deletes the old')
  .replace(' (πολυκατοικίες και υπαλλήλους)', ' (buildings and employees)').replace(' (πολυκατοικίες)', ' (buildings)').replace(' (υπαλλήλους)', ' (employees)')]);

// Words replaced inside any text still containing Greek (longest first).
const words = [
  ['πολυκ.', 'bldg'], ['επισκέψεις', 'visits'], ['πολ.', 'bldg'], ['επ.', 'visits'], ['απ.', 'abs.'], ['τέλος', 'ends'], ['έως', 'until'],
  ['πολυκατοικίες', 'buildings'], ['υπάλληλοι', 'employees'], ['εβδομάδα', 'week'], ['Κλειστά', 'Closed'], ['Ελεύθερος', 'Free'],
  ['Άδεια', 'Leave'], ['Ασθένεια', 'Sick leave'], ['Απουσία', 'Absent'], ['Ρεπό', 'Day off'], ['Άλλο', 'Other'],
  ['Όλες οι πόλεις', 'All branches'], ['ημέρες', 'days'], ['ώρες', 'hours'], ['π.χ.', 'e.g.'],
  ['Δευτέρα', 'Monday'], ['Τρίτη', 'Tuesday'], ['Τετάρτη', 'Wednesday'], ['Πέμπτη', 'Thursday'], ['Παρασκευή', 'Friday'],
  ['Διαχειριστής', 'Administrator'], ['Υπεύθυνος βάρδιας', 'Shift supervisor'], ['Υπάλληλος', 'Employee'],
  ['Πρόγραμμα Συνεργείου', 'Cleaning crew schedule'], ['Πρωτοχρονιά', "New Year's Day"], ['Χριστούγεννα', 'Christmas Day']
];

export default { exact, patterns, words };
