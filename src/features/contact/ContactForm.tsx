import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from 'hamasakis-ui/button';
import { Field, Form, Input, Textarea } from 'hamasakis-ui/form';
import { PixelIcon } from 'hamasakis-ui/pixel-icon';

export function ContactForm() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Contact from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:contato@hamasakis.dev?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Field label={t('contact.form.name')}>
        <Input type="text" name="name" value={formData.name} onChange={handleChange} required />
      </Field>

      <Field label={t('contact.form.email')}>
        <Input type="email" name="email" value={formData.email} onChange={handleChange} required />
      </Field>

      <Field label={t('contact.form.message')}>
        <Textarea name="message" rows={5} value={formData.message} onChange={handleChange} required />
      </Field>

      <Button
        type="submit"
        variant="primary"
        disabled={isSubmitted}
        className="flex items-center justify-center gap-2 py-3 uppercase tracking-wider"
      >
        <PixelIcon name="send" />
        {isSubmitted ? t('contact.form.sent') : t('contact.form.send')}
      </Button>
    </Form>
  );
}
