import React from 'react';
import { Form, Input, Select, DatePicker, Radio, Button, message } from 'antd';


const { TextArea } = Input;
const { Option } = Select;


export default function FormInputPage() {
const [form] = Form.useForm();


const onFinish = (values) => {
message.success('Form submitted successfully!');
console.log('Form Values:', values);
};


return (
<div style={{ maxWidth: 720, margin: '40px auto', padding: 24, background: '#eae4e4ff', borderRadius: 8 }}>
<h2 style={{ marginBottom: 16, color: '#000'}}>Really cool form</h2>


<Form form={form} layout="vertical" onFinish={onFinish}>
<Form.Item
name="username"
label="Username"
rules={[{ required: true, message: 'Please input your username' }]}
>
<Input placeholder="Enter username" />
</Form.Item>


<Form.Item
name="password"
label="Password"
rules={[{ required: true, message: 'Please input your password' }]}
>
<Input.Password placeholder="Enter password" />
</Form.Item>


<Form.Item name="bio" label="Bio">
<TextArea rows={4} placeholder="Tell us about yourself (optional)" />
</Form.Item>


<Form.Item
name="gender"
label="Gender"
rules={[{ required: true, message: 'Please select your gender' }]}
>
<Select placeholder="Select gender">
<Option value="male">Male</Option>
<Option value="female">Female</Option>
</Select>
</Form.Item>


<Form.Item
name="birthday"
label="Birthday"
rules={[{ required: true, message: 'Please pick your birthday' }]}
>
<DatePicker style={{ width: '100%' }} />
</Form.Item>


<Form.Item name="subscribe" label="Subscribe Newsletter">
<Radio.Group>
<Radio value="yes">Yes</Radio>
<Radio value="no">No</Radio>
</Radio.Group>
</Form.Item>


<Form.Item>
<Button type="primary" htmlType="submit">
Submit
</Button>
</Form.Item>
</Form>
</div>
);
}