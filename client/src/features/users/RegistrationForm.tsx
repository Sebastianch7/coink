import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../app/store'; // Fix lint
import { fetchCountries, fetchDepartments, fetchMunicipalities } from '../locations/locationSlice';
import { registerUser, resetStatus } from '../users/userSlice';

const RegistrationForm = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { countries, departments, municipalities } = useSelector((state: RootState) => state.locations);
    const { status, error } = useSelector((state: RootState) => state.users);

    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        address: '',
        countryId: '',
        departmentId: '',
        municipalityId: '',
    });

    useEffect(() => {
        dispatch(fetchCountries());
    }, [dispatch]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));

        if (name === 'countryId') {
            dispatch(fetchDepartments(Number(value)));
            setFormData((prev) => ({ ...prev, departmentId: '', municipalityId: '' }));
        }
        if (name === 'departmentId') {
            dispatch(fetchMunicipalities(Number(value)));
            setFormData((prev) => ({ ...prev, municipalityId: '' }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(registerUser({
            name: formData.name,
            phone: formData.phone,
            address: formData.address,
            municipalityId: Number(formData.municipalityId),
        }));
    };

    if (status === 'succeeded') {
        return (
            <div className="container">
                <h2>Registration Successful!</h2>
                <button onClick={() => {
                    dispatch(resetStatus());
                    setFormData({ name: '', phone: '', address: '', countryId: '', departmentId: '', municipalityId: '' });
                }}>Register Another</button>
            </div>
        );
    }

    return (
        <div className="container" style={{ maxWidth: '500px', margin: '2rem auto' }}>
            <h2>User Registration</h2>
            {error && <p style={{ color: 'red' }}>Error: {JSON.stringify(error)}</p>}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                    <label>Name:</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required className="input" />
                </div>
                <div>
                    <label>Phone:</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="input" />
                </div>
                <div>
                    <label>Country:</label>
                    <select name="countryId" value={formData.countryId} onChange={handleChange} required className="input">
                        <option value="">Select Country</option>
                        {countries.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                </div>
                <div>
                    <label>Department:</label>
                    <select name="departmentId" value={formData.departmentId} onChange={handleChange} required disabled={!formData.countryId} className="input">
                        <option value="">Select Department</option>
                        {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
                    </select>
                </div>
                <div>
                    <label>Municipality:</label>
                    <select name="municipalityId" value={formData.municipalityId} onChange={handleChange} required disabled={!formData.departmentId} className="input">
                        <option value="">Select Municipality</option>
                        {municipalities.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
                    </select>
                </div>
                <div>
                    <label>Address:</label>
                    <input type="text" name="address" value={formData.address} onChange={handleChange} required className="input" />
                </div>
                <button type="submit" disabled={status === 'loading'} className="btn">
                    {status === 'loading' ? 'Registering...' : 'Register'}
                </button>
            </form>
        </div>
    );
};

export default RegistrationForm;
