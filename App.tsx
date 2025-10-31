import React, { useState, useMemo, useRef } from 'react';
import type { Student, Subject, Scores } from './types';
import Header from './components/Header';
import Controls from './components/Controls';
import GradeTable from './components/GradeTable';

// Define XLSX type to avoid TypeScript errors for the global variable from the script tag
declare var XLSX: any;

interface FooterData {
  diaDiemNgayThang: string;
  truongDonVi: string;
  tmBanChapHanh: string;
  ktChuTich: string;
  phoChuTich: string;
}

const initialStudents: Student[] = [
    { id: 'vs-1', stt: 1, soThi: 'D.292', capThi: 'Đai trắng 1 vạch xanh' },
    { id: 'vs-2', stt: 2, soThi: 'D.296', capThi: 'Đai trắng 1 vạch xanh' },
    { id: 'vs-3', stt: 3, soThi: 'D.297', capThi: 'Đai trắng 1 vạch xanh' },
    { id: 'vs-4', stt: 4, soThi: 'D.298', capThi: 'Đai trắng 1 vạch xanh' },
    { id: 'vs-5', stt: 5, soThi: 'D.299', capThi: 'Đai trắng 1 vạch xanh' },
    { id: 'vs-6', stt: 6, soThi: 'D.300', capThi: 'Đai trắng 1 vạch xanh' },
    { id: 'vs-7', stt: 7, soThi: 'D.301', capThi: 'Đai trắng 1 vạch xanh' },
    { id: 'vs-8', stt: 8, soThi: 'D.302', capThi: 'Đai trắng 2 vạch xanh' },
    { id: 'vs-9', stt: 9, soThi: 'D.303', capThi: 'Đai trắng 2 vạch xanh' },
    { id: 'vs-10', stt: 10, soThi: 'D.304', capThi: 'Đai xanh 1 vạch nâu' },
    { id: 'vs-11', stt: 11, soThi: 'D.325', capThi: 'Đai xanh 1 vạch nâu' },
    { id: 'vs-12', stt: 12, soThi: 'D.326', capThi: 'Đai xanh 2 vạch nâu' },
];

const initialSubjects: Subject[] = [
    { id: 'kata1', name: 'KATA1' },
    { id: 'kata2', name: 'KATA2' },
    { id: 'kata3', name: 'KATA3' },
    { id: 'kihon', name: 'KIHON' },
    { id: 'theluc', name: 'THỂ LỰC' },
    { id: 'oyodos', name: 'OYODOS' },
    { id: 'tuve', name: 'TỰ VỆ' },
    { id: 'kumite', name: 'KUMITE' },
    { id: 'congpha', name: 'CÔNG PHÁ' },
];

const CAP_THI_OPTIONS = [
    'Đai trắng 1 vạch xanh',
    'Đai trắng 2 vạch xanh',
    'Đai xanh',
    'Đai xanh 1 vạch nâu',
    'Đai xanh 2 vạch nâu',
    'Đai xanh 3 vạch nâu',
    'Đai nâu',
    'Đai nâu 1 vạch đen',
    'Đai nâu 2 vạch đen',
    'Đai nâu 3 vạch đen',
    'Đai nâu 4 vạch đen',
];

const initialScores: Scores = {};

const EditableInput: React.FC<{
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder: string;
    className?: string;
    ariaLabel: string;
}> = ({ value, onChange, placeholder, className = '', ariaLabel }) => (
    <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className={`w-full bg-transparent focus:outline-none focus:bg-blue-50 p-1 rounded-sm transition-colors ${className}`}
    />
);


function App() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [subjects, setSubjects] = useState<Subject[]>(initialSubjects);
  const [scores, setScores] = useState<Scores>(initialScores);

  const [footerData, setFooterData] = useState<FooterData>({
    diaDiemNgayThang: 'Khánh Hòa, ngày     tháng     năm 2025',
    truongDonVi: 'TRƯỞNG ĐƠN VỊ TỔ CHỨC',
    tmBanChapHanh: 'TM. BAN CHẤP HÀNH HỘI',
    ktChuTich: 'KT. CHỦ TỊCH',
    phoChuTich: 'PHÓ CHỦ TỊCH',
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFooterChange = (field: keyof FooterData, value: string) => {
    setFooterData(prev => ({...prev, [field]: value}));
  };

  const handleScoreChange = (studentId: string, subjectId: string, value: string) => {
    const numValue = parseFloat(value);
    if (value === '' || (!isNaN(numValue) && numValue >= 0 && numValue <= 10)) {
        setScores(prevScores => ({
            ...prevScores,
            [studentId]: {
                ...prevScores[studentId],
                [subjectId]: value,
            },
        }));
    }
  };
  
  const handleStudentInfoChange = (studentId: string, field: keyof Omit<Student, 'id' | 'stt'>, value: string) => {
    setStudents(prevStudents => 
        prevStudents.map(student => 
            student.id === studentId ? { ...student, [field]: value } : student
        )
    );
  };

  const handleAddStudent = () => {
    setStudents(prev => {
        const newStudent: Student = {
            id: `student-${Date.now()}`,
            stt: prev.length + 1,
            soThi: '',
            capThi: CAP_THI_OPTIONS[0],
        };
        return [...prev, newStudent];
    });
  };

  const handleAddSubject = () => {
    const name = prompt("Nhập tên môn thi mới:");
    if (name && name.trim() !== '') {
        const newSubject: Subject = {
            id: `subject-${Date.now()}`,
            name: name.trim().toUpperCase(),
        };
        setSubjects(prev => [...prev, newSubject]);
    }
  };

  const studentAverages = useMemo(() => {
    const averages: { [studentId: string]: number } = {};
    students.forEach(student => {
        const studentScores = scores[student.id] ? Object.values(scores[student.id]) : [];
        const numericScores = studentScores
            .map(s => parseFloat(s as string))
            .filter(n => !isNaN(n) && n >= 0 && n <= 10);
        
        if (numericScores.length > 0) {
            const sum = numericScores.reduce((acc, score) => acc + score, 0);
            averages[student.id] = sum / numericScores.length;
        } else {
            averages[student.id] = NaN;
        }
    });
    return averages;
  }, [students, scores]);

  const studentResults = useMemo(() => {
    const results: { [studentId: string]: string } = {};
    const PASSING_SCORE = 5.0;
    const MINIMUM_SCORE = 4.0;

    students.forEach(student => {
        const studentScores = scores[student.id] ? Object.values(scores[student.id]) : [];
        const numericScores = studentScores
            .map(s => parseFloat(s as string))
            .filter(n => !isNaN(n));
        
        const hasFailingScore = numericScores.some(score => score < MINIMUM_SCORE);

        if (hasFailingScore) {
            results[student.id] = 'Không đạt';
            return;
        }

        const avg = studentAverages[student.id];
        if (isNaN(avg) || numericScores.length === 0) {
            results[student.id] = '';
        } else {
            results[student.id] = avg >= PASSING_SCORE ? 'Đạt' : 'Không đạt';
        }
    });
    return results;
  }, [students, scores, studentAverages]);

  const duplicateSoThi = useMemo(() => {
    const soThiCounts = new Map<string, number>();
    students.forEach(student => {
        const soThi = student.soThi.trim();
        if (soThi !== '') {
            soThiCounts.set(soThi, (soThiCounts.get(soThi) || 0) + 1);
        }
    });

    const duplicates = new Set<string>();
    for (const [soThi, count] of soThiCounts.entries()) {
        if (count > 1) {
            duplicates.add(soThi);
        }
    }
    return duplicates;
  }, [students]);

  // FIX: The original handleExportToExcel function was incomplete, causing a syntax error.
  // It has been replaced with a placeholder to allow the application to compile.
  const handleExportToExcel = () => {
    if (typeof XLSX === 'undefined') {
        alert('Thư viện xuất Excel chưa được tải. Vui lòng kiểm tra kết nối mạng và thử lại.');
        return;
    }
    alert("Chức năng xuất Excel chưa được hoàn thiện.");
  };

  return (
    <div className="container mx-auto p-4 font-sans bg-slate-50 min-h-screen">
      <div className="max-w-screen-xl mx-auto bg-white p-6 sm:p-8 rounded-lg shadow-lg">
        <Header />
        <main className="mt-8">
          <Controls
            onAddStudent={handleAddStudent}
            onAddSubject={handleAddSubject}
            onExportExcel={handleExportToExcel}
          />
          <GradeTable
            students={students}
            subjects={subjects}
            scores={scores}
            studentAverages={studentAverages}
            studentResults={studentResults}
            onScoreChange={handleScoreChange}
            onStudentInfoChange={handleStudentInfoChange}
            capThiOptions={CAP_THI_OPTIONS}
            duplicateSoThi={duplicateSoThi}
          />
        </main>
        <footer className="mt-16 print:hidden">
            <div className="flex flex-col sm:flex-row justify-around text-center text-sm font-semibold gap-8 sm:gap-0">
                <div className="sm:w-1/3">
                    <p className="font-bold">
                        <EditableInput
                            value={footerData.truongDonVi}
                            onChange={(e) => handleFooterChange('truongDonVi', e.target.value)}
                            placeholder="TRƯỞNG ĐƠN VỊ TỔ CHỨC"
                            ariaLabel="Trưởng đơn vị tổ chức"
                            className="text-center font-bold"
                        />
                    </p>
                    <p className="mt-16">(Ký, ghi rõ họ tên)</p>
                </div>
                <div className="sm:w-1/3">
                    <p>
                        <EditableInput
                            value={footerData.diaDiemNgayThang}
                            onChange={(e) => handleFooterChange('diaDiemNgayThang', e.target.value)}
                            placeholder="Địa điểm, ngày ... tháng ... năm"
                            ariaLabel="Địa điểm, ngày tháng năm"
                            className="text-center"
                        />
                    </p>
                    <p className="font-bold mt-2">
                        <EditableInput
                            value={footerData.tmBanChapHanh}
                            onChange={(e) => handleFooterChange('tmBanChapHanh', e.target.value)}
                            placeholder="TM. BAN CHẤP HÀNH"
                            ariaLabel="Thay mặt ban chấp hành"
                            className="text-center font-bold"
                        />
                    </p>
                    <p className="font-bold">
                        <EditableInput
                            value={footerData.ktChuTich}
                            onChange={(e) => handleFooterChange('ktChuTich', e.target.value)}
                            placeholder="KT. CHỦ TỊCH"
                            ariaLabel="Ký thay chủ tịch"
                            className="text-center font-bold"
                        />
                    </p>
                    <p className="font-bold">
                        <EditableInput
                            value={footerData.phoChuTich}
                            onChange={(e) => handleFooterChange('phoChuTich', e.target.value)}
                            placeholder="PHÓ CHỦ TỊCH"
                            ariaLabel="Phó chủ tịch"
                            className="text-center font-bold"
                        />
                    </p>
                    <p className="mt-12">(Ký, ghi rõ họ tên, đóng dấu)</p>
                </div>
            </div>
        </footer>
      </div>
    </div>
  );
}

// FIX: Added the missing default export for the App component.
export default App;