import { useState, useEffect } from 'react';
import { Upload, CheckCircle, XCircle, AlertCircle, Shield, CreditCard as Edit2, Save, X } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Phrase } from '../types';

interface CSVRow {
  phrase: string;
  definition: string;
  example_sentence_1: string;
  example_sentence_2: string;
  common_mistake: string;
  spanish_translation?: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

interface UploadResult {
  success: number;
  failed: number;
  errors: string[];
}

export default function Admin() {
  const { isAdmin } = useAuth();
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState<UploadResult | null>(null);
  const [preview, setPreview] = useState<CSVRow[]>([]);
  const [activeTab, setActiveTab] = useState<'upload' | 'edit-exercises'>('upload');
  const [phrases, setPhrases] = useState<Phrase[]>([]);
  const [editingPhrase, setEditingPhrase] = useState<Phrase | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (activeTab === 'edit-exercises') {
      loadPhrases();
    }
  }, [activeTab]);

  const loadPhrases = async () => {
    const { data, error } = await supabase
      .from('phrases')
      .select('*')
      .order('phrase');

    if (!error && data) {
      setPhrases(data);
    }
  };

  const handleSavePhrase = async () => {
    if (!editingPhrase) return;

    setSaving(true);
    try {
      const { error } = await supabase
        .from('phrases')
        .update({
          definition: editingPhrase.definition,
          example_sentence_1: editingPhrase.example_sentence_1,
          example_sentence_2: editingPhrase.example_sentence_2,
          common_mistake: editingPhrase.common_mistake,
          spanish_translation: editingPhrase.spanish_translation,
        })
        .eq('id', editingPhrase.id);

      if (!error) {
        setPhrases(phrases.map(p => p.id === editingPhrase.id ? editingPhrase : p));
        setEditingPhrase(null);
      }
    } finally {
      setSaving(false);
    }
  };

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex flex-col items-center justify-center py-12">
              <Shield className="w-16 h-16 text-gray-400 mb-4" />
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h1>
              <p className="text-gray-600">You do not have permission to access this page.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const parseCSV = (text: string): CSVRow[] => {
    const lines = text.split('\n').filter(line => line.trim());

    const rows: CSVRow[] = [];

    for (let i = 1; i < lines.length; i++) {
      const values: string[] = [];
      let current = '';
      let inQuotes = false;

      for (let char of lines[i]) {
        if (char === '"') {
          inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
          values.push(current.trim());
          current = '';
        } else {
          current += char;
        }
      }
      values.push(current.trim());

      if (values.length >= 6) {
        rows.push({
          phrase: values[0],
          definition: values[1],
          example_sentence_1: values[2],
          example_sentence_2: values[3],
          common_mistake: values[4],
          spanish_translation: values[5] || undefined,
          difficulty: (values[6] || 'beginner') as 'beginner' | 'intermediate' | 'advanced',
        });
      }
    }

    return rows;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);

      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        const parsed = parseCSV(text);
        setPreview(parsed.slice(0, 3));
      };
      reader.readAsText(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setResult(null);

    try {
      const text = await file.text();
      const rows = parseCSV(text);

      let success = 0;
      let failed = 0;
      const errors: string[] = [];

      for (const row of rows) {
        try {
          const { error } = await supabase.from('phrases').insert({
            phrase: row.phrase,
            meaning: row.definition,
            definition: row.definition,
            example_sentence_1: row.example_sentence_1,
            example_sentence_2: row.example_sentence_2,
            common_mistake: row.common_mistake,
            spanish_translation: row.spanish_translation,
            difficulty: row.difficulty,
          });

          if (error) {
            failed++;
            errors.push(`Failed to insert "${row.phrase}": ${error.message}`);
          } else {
            success++;
          }
        } catch (err) {
          failed++;
          errors.push(`Error processing "${row.phrase}": ${err instanceof Error ? err.message : 'Unknown error'}`);
        }
      }

      setResult({ success, failed, errors });
    } catch (err) {
      setResult({
        success: 0,
        failed: 0,
        errors: [`Failed to parse CSV: ${err instanceof Error ? err.message : 'Unknown error'}`],
      });
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Panel</h1>
          <p className="text-gray-600 mb-8">Manage phrases and exercise content</p>

          <div className="mb-8 border-b border-gray-200">
            <div className="flex space-x-4">
              <button
                onClick={() => setActiveTab('upload')}
                className={`pb-4 px-4 font-medium transition-colors ${
                  activeTab === 'upload'
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Upload Phrases
              </button>
              <button
                onClick={() => setActiveTab('edit-exercises')}
                className={`pb-4 px-4 font-medium transition-colors ${
                  activeTab === 'edit-exercises'
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                Edit Exercise Content
              </button>
            </div>
          </div>

          {activeTab === 'upload' && (
            <>
              <div className="mb-8 p-6 bg-blue-50 rounded-lg">
                <h2 className="text-lg font-semibold text-gray-900 mb-3">CSV Format</h2>
                <p className="text-sm text-gray-700 mb-3">
                  Your CSV file should have the following columns (in this order):
                </p>
                <ol className="text-sm text-gray-700 space-y-1 list-decimal list-inside">
                  <li><strong>phrase</strong> - The English phrase</li>
                  <li><strong>definition</strong> - Simple definition for B1 students</li>
                  <li><strong>example_sentence_1</strong> - First contrasting example</li>
                  <li><strong>example_sentence_2</strong> - Second contrasting example</li>
                  <li><strong>common_mistake</strong> - "Be aware" tip for Spanish speakers</li>
                  <li><strong>spanish_translation</strong> - Optional Spanish translation</li>
                  <li><strong>difficulty</strong> - beginner, intermediate, or advanced</li>
                </ol>
              </div>

              <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select CSV File
              </label>
              <input
                type="file"
                accept=".csv"
                onChange={handleFileChange}
                className="block w-full text-sm text-gray-900 border border-gray-300 rounded-lg cursor-pointer bg-gray-50 focus:outline-none"
              />
            </div>

            {preview.length > 0 && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Preview (first 3 rows)
                </h3>
                <div className="space-y-4">
                  {preview.map((row, idx) => (
                    <div key={idx} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className="font-semibold text-gray-700">Phrase:</span>
                          <p className="text-gray-900">{row.phrase}</p>
                        </div>
                        <div>
                          <span className="font-semibold text-gray-700">Definition:</span>
                          <p className="text-gray-900">{row.definition}</p>
                        </div>
                        <div>
                          <span className="font-semibold text-gray-700">Example 1:</span>
                          <p className="text-gray-900">{row.example_sentence_1}</p>
                        </div>
                        <div>
                          <span className="font-semibold text-gray-700">Example 2:</span>
                          <p className="text-gray-900">{row.example_sentence_2}</p>
                        </div>
                        <div className="col-span-2">
                          <span className="font-semibold text-gray-700">Be Aware:</span>
                          <p className="text-gray-900">{row.common_mistake}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={handleUpload}
              disabled={!file || uploading}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              <Upload size={20} />
              {uploading ? 'Uploading...' : 'Upload Phrases'}
            </button>

            {result && (
              <div className="mt-6 p-6 rounded-lg border-2">
                <div className="flex items-center gap-3 mb-4">
                  {result.failed === 0 ? (
                    <CheckCircle className="text-green-600" size={24} />
                  ) : result.success === 0 ? (
                    <XCircle className="text-red-600" size={24} />
                  ) : (
                    <AlertCircle className="text-yellow-600" size={24} />
                  )}
                  <h3 className="text-xl font-semibold text-gray-900">Upload Results</h3>
                </div>

                <div className="space-y-2 mb-4">
                  <p className="text-green-700">
                    <span className="font-semibold">Successful:</span> {result.success}
                  </p>
                  {result.failed > 0 && (
                    <p className="text-red-700">
                      <span className="font-semibold">Failed:</span> {result.failed}
                    </p>
                  )}
                </div>

                {result.errors.length > 0 && (
                  <div className="mt-4">
                    <p className="font-semibold text-gray-900 mb-2">Errors:</p>
                    <div className="bg-red-50 rounded-lg p-4 max-h-60 overflow-y-auto">
                      {result.errors.map((error, idx) => (
                        <p key={idx} className="text-sm text-red-800 mb-1">
                          {error}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
              </div>
            </>
          )}

          {activeTab === 'edit-exercises' && (
            <div className="space-y-6">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Edit Exercise Content</h2>
                <p className="text-gray-600">
                  Modify the definitions, examples, and tips used to generate exercises.
                </p>
              </div>

              {phrases.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <p>No phrases found. Upload phrases first.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {phrases.map((phrase) => (
                    <div
                      key={phrase.id}
                      className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                    >
                      {editingPhrase?.id === phrase.id ? (
                        <div className="space-y-4">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="text-xl font-bold text-gray-900">{phrase.phrase}</h3>
                              <span className="inline-block mt-2 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                                {phrase.difficulty}
                              </span>
                            </div>
                            <button
                              onClick={() => setEditingPhrase(null)}
                              className="text-gray-500 hover:text-gray-700"
                            >
                              <X size={20} />
                            </button>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Definition (used in meaning recognition exercises)
                            </label>
                            <textarea
                              value={editingPhrase.definition || ''}
                              onChange={(e) =>
                                setEditingPhrase({ ...editingPhrase, definition: e.target.value })
                              }
                              rows={2}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Example Sentence 1 (used in cloze and usage exercises)
                            </label>
                            <textarea
                              value={editingPhrase.example_sentence_1 || ''}
                              onChange={(e) =>
                                setEditingPhrase({
                                  ...editingPhrase,
                                  example_sentence_1: e.target.value,
                                })
                              }
                              rows={2}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                              placeholder="Must contain the phrase itself"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Example Sentence 2 (used in sentence builder exercises)
                            </label>
                            <textarea
                              value={editingPhrase.example_sentence_2 || ''}
                              onChange={(e) =>
                                setEditingPhrase({
                                  ...editingPhrase,
                                  example_sentence_2: e.target.value,
                                })
                              }
                              rows={2}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Common Mistake / Be Aware Tip
                            </label>
                            <textarea
                              value={editingPhrase.common_mistake || ''}
                              onChange={(e) =>
                                setEditingPhrase({
                                  ...editingPhrase,
                                  common_mistake: e.target.value,
                                })
                              }
                              rows={2}
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Spanish Translation
                            </label>
                            <input
                              type="text"
                              value={editingPhrase.spanish_translation || ''}
                              onChange={(e) =>
                                setEditingPhrase({
                                  ...editingPhrase,
                                  spanish_translation: e.target.value,
                                })
                              }
                              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                          </div>

                          <div className="flex gap-3 pt-4">
                            <button
                              onClick={handleSavePhrase}
                              disabled={saving}
                              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                            >
                              <Save size={20} />
                              {saving ? 'Saving...' : 'Save Changes'}
                            </button>
                            <button
                              onClick={() => setEditingPhrase(null)}
                              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 mb-2">{phrase.phrase}</h3>
                              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                                {phrase.difficulty}
                              </span>
                            </div>
                            <button
                              onClick={() => setEditingPhrase(phrase)}
                              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                            >
                              <Edit2 size={18} />
                              Edit
                            </button>
                          </div>

                          <div className="grid grid-cols-1 gap-4 mt-4 text-sm">
                            <div className="bg-gray-50 p-3 rounded">
                              <span className="font-semibold text-gray-700">Definition:</span>
                              <p className="text-gray-900 mt-1">{phrase.definition || 'Not set'}</p>
                            </div>
                            <div className="bg-gray-50 p-3 rounded">
                              <span className="font-semibold text-gray-700">Example 1:</span>
                              <p className="text-gray-900 mt-1">{phrase.example_sentence_1 || 'Not set'}</p>
                            </div>
                            <div className="bg-gray-50 p-3 rounded">
                              <span className="font-semibold text-gray-700">Example 2:</span>
                              <p className="text-gray-900 mt-1">{phrase.example_sentence_2 || 'Not set'}</p>
                            </div>
                            <div className="bg-gray-50 p-3 rounded">
                              <span className="font-semibold text-gray-700">Common Mistake:</span>
                              <p className="text-gray-900 mt-1">{phrase.common_mistake || 'Not set'}</p>
                            </div>
                            <div className="bg-gray-50 p-3 rounded">
                              <span className="font-semibold text-gray-700">Spanish:</span>
                              <p className="text-gray-900 mt-1">{phrase.spanish_translation || 'Not set'}</p>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
